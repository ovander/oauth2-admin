/**
 * Tests for guardNavigation (src/router/guard.ts), the decision router.ts's
 * beforeEach returns to the router.
 *
 * We call guardNavigation directly rather than mounting the full router, which
 * is faster and more precise. router.spec.ts covers the wiring on the real
 * router: the returned redirect is followed, an error cancels the navigation.
 *
 * Security relevance:
 *  password change — a forced-password-change gate must redirect EVERY route
 *          (except the change-password page itself) until resolved.
 *  F-04 — safe redirect: the redirect appended to the Login URL must not
 *          allow open-redirect payloads to survive into the query string.
 *  requiresAuth — unauthenticated users must never reach admin routes.
 *  requiresSuperAdmin — lower-privilege users must be blocked from
 *          super-admin-only routes (Users list, Admin Logs).
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import {
  flagPasswordChangeRequired,
  clearPasswordChangeRequired,
} from '@/services/adminGuards'

// ─── Shared mock store state ──────────────────────────────────────────────────
const storeState = {
  isAuthenticated: false,
  isSuperAdmin:    false,
  checkAuth:       vi.fn().mockResolvedValue(false),
}

vi.mock('@/stores/authStore', () => ({
  useAuthStore: () => storeState,
}))

// ─── Minimal route definitions to exercise each guard branch ─────────────────
import { useAuthStore } from '@/stores/authStore'

// The guard's decision lives in src/router/guard.ts, which router.ts runs on
// every navigation; these tests exercise that very function.
import { guardNavigation } from '@/router/guard'

type GuardNext = (arg?: unknown) => void

interface RouteLocation {
  meta:     Record<string, unknown>
  fullPath: string
  name?:    string
}

/**
 * runGuard runs guardNavigation and reports its answer through `next`, so each
 * test reads as the navigation's outcome. router.ts returns the answer to the
 * router instead; router.spec.ts covers that wiring.
 */
async function runGuard(
  to:   RouteLocation,
  next: GuardNext,
) {
  const redirect = await guardNavigation(to, useAuthStore())
  return redirect ? next(redirect) : next()
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe('Router guards', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    storeState.isAuthenticated = false
    storeState.isSuperAdmin    = false
    storeState.checkAuth       = vi.fn().mockResolvedValue(false)
    clearPasswordChangeRequired()
  })

  // ── forced password-change gate ──────────────────────────────────────────────

  describe('forced password change gate', () => {
    it('redirects every other route to ChangePassword while the gate is set', async () => {
      storeState.isAuthenticated = true
      flagPasswordChangeRequired()
      const next = vi.fn()
      await runGuard({ meta: { requiresAuth: true }, fullPath: '/apps', name: 'Applications' }, next)
      expect(next).toHaveBeenCalledWith({ name: 'ChangePassword' })
      clearPasswordChangeRequired()
    })

    it('lets the change-password page itself through (no redirect-to-self loop)', async () => {
      flagPasswordChangeRequired()
      const next = vi.fn()
      await runGuard({ meta: { guest: true, passwordChange: true }, fullPath: '/auth/change-password', name: 'ChangePassword' }, next)
      expect(next).toHaveBeenCalledWith()
      clearPasswordChangeRequired()
    })
  })

  // ── Guest redirect (already authenticated) ───────────────────────────────────

  describe('guest route guard', () => {
    it('redirects authenticated user away from login to Dashboard', async () => {
      storeState.isAuthenticated = true
      const next = vi.fn()
      await runGuard({ meta: { guest: true }, fullPath: '/auth/login' }, next)
      expect(next).toHaveBeenCalledWith({ name: 'Dashboard' })
    })

    it('lets an authenticated admin open the change-password page', async () => {
      storeState.isAuthenticated = true
      const next = vi.fn()
      await runGuard({ meta: { guest: true, passwordChange: true }, fullPath: '/auth/change-password', name: 'ChangePassword' }, next)
      expect(next).toHaveBeenCalledWith()
    })

    it('still redirects an authenticated admin away from the other guest pages', async () => {
      storeState.isAuthenticated = true
      for (const name of ['ForgotPassword', 'ResetPassword']) {
        const next = vi.fn()
        await runGuard({ meta: { guest: true }, fullPath: `/auth/${name}`, name }, next)
        expect(next).toHaveBeenCalledWith({ name: 'Dashboard' })
      }
    })

    it('allows unauthenticated user to reach login page', async () => {
      storeState.isAuthenticated = false
      const next = vi.fn()
      await runGuard({ meta: { guest: true }, fullPath: '/auth/login' }, next)
      expect(next).toHaveBeenCalledWith()
    })
  })

  // ── requiresAuth guard ────────────────────────────────────────────────────────

  describe('requiresAuth guard', () => {
    it('redirects unauthenticated user to Login', async () => {
      storeState.isAuthenticated = false
      const next = vi.fn()
      await runGuard({ meta: { requiresAuth: true }, fullPath: '/apps' }, next)
      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Login' }),
      )
    })

    it('appends safe redirect path to Login redirect', async () => {
      storeState.isAuthenticated = false
      const next = vi.fn()
      await runGuard({ meta: { requiresAuth: true }, fullPath: '/security' }, next)
      expect(next).toHaveBeenCalledWith({
        name: 'Login',
        query: { redirect: '/security' },
      })
    })

    it('does NOT append protocol-relative redirect path (F-04)', async () => {
      storeState.isAuthenticated = false
      const next = vi.fn()
      // //evil.com starts with // — must be rejected
      await runGuard({ meta: { requiresAuth: true }, fullPath: '//evil.com/steal' }, next)
      expect(next).toHaveBeenCalledWith({
        name:  'Login',
        query: {}, // no redirect appended
      })
    })

    it('allows authenticated user to proceed', async () => {
      storeState.isAuthenticated = true
      const next = vi.fn()
      await runGuard({ meta: { requiresAuth: true }, fullPath: '/apps' }, next)
      expect(next).toHaveBeenCalledWith()
    })
  })

  // ── requiresSuperAdmin guard ──────────────────────────────────────────────────

  describe('requiresSuperAdmin guard', () => {
    it('redirects non-super-admin to Forbidden', async () => {
      storeState.isAuthenticated = true
      storeState.isSuperAdmin    = false
      const next = vi.fn()
      await runGuard({ meta: { requiresAuth: true, requiresSuperAdmin: true }, fullPath: '/users' }, next)
      expect(next).toHaveBeenCalledWith({ name: 'Forbidden' })
    })

    it('allows super-admin to proceed', async () => {
      storeState.isAuthenticated = true
      storeState.isSuperAdmin    = true
      const next = vi.fn()
      await runGuard({ meta: { requiresAuth: true, requiresSuperAdmin: true }, fullPath: '/users' }, next)
      expect(next).toHaveBeenCalledWith()
    })
  })

  // ── checkAuth is called on cold navigation ────────────────────────────────────

  describe('cold navigation (page reload)', () => {
    it('calls checkAuth when user is not authenticated on initial navigation', async () => {
      storeState.isAuthenticated = false
      const next = vi.fn()
      await runGuard({ meta: {}, fullPath: '/some-page' }, next)
      expect(storeState.checkAuth).toHaveBeenCalled()
    })

    it('does NOT call checkAuth again when user is already authenticated', async () => {
      storeState.isAuthenticated = true
      const next = vi.fn()
      await runGuard({ meta: {}, fullPath: '/some-page' }, next)
      expect(storeState.checkAuth).not.toHaveBeenCalled()
    })
  })
})
