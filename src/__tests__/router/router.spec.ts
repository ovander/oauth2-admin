/**
 * Tests for the navigation guard as router.ts wires it into the real router.
 *
 * guards.spec.ts covers guardNavigation's decisions; these tests cover what the
 * router does with them: a returned location redirects, undefined proceeds, and
 * a guard that throws cancels the navigation (fail closed). The guard returns
 * its answer instead of calling the `next()` callback, which vue-router 5
 * deprecates (VUE_ROUTER_R0025) ahead of removing it.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { MockInstance } from 'vitest'

vi.mock('@/router/guard', () => ({ guardNavigation: vi.fn() }))
vi.mock('@/stores/authStore', () => ({ useAuthStore: () => ({}) }))

import router from '@/router/router'
import { guardNavigation } from '@/router/guard'

const guard = vi.mocked(guardNavigation)

describe('router.ts navigation guard', () => {
  let warn: MockInstance

  beforeEach(async () => {
    guard.mockReset()
    guard.mockResolvedValue(undefined)
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    await router.push('/403')
  })

  afterEach(() => {
    warn.mockRestore()
  })

  it('proceeds when guardNavigation returns undefined', async () => {
    await router.push('/apps')
    expect(guard).toHaveBeenCalledWith(expect.objectContaining({ name: 'Applications' }), expect.anything())
    expect(router.currentRoute.value.name).toBe('Applications')
    expect(document.title).toBe('Applications | Socrate')
  })

  it('redirects to the location guardNavigation returns', async () => {
    guard.mockImplementation(async (to) => (to.name === 'Login' ? undefined : { name: 'Login' }))
    await router.push('/apps')
    expect(router.currentRoute.value.name).toBe('Login')
  })

  it('cancels the navigation when guardNavigation throws (fail closed)', async () => {
    guard.mockRejectedValue(new Error('session check failed'))
    await expect(router.push('/apps')).rejects.toThrow('session check failed')
    expect(router.currentRoute.value.name).toBe('Forbidden')
  })

  it('does not use the deprecated next() callback', async () => {
    await router.push('/apps')
    // The guard must have run, or the absence of a warning proves nothing.
    expect(guard).toHaveBeenCalledWith(expect.objectContaining({ name: 'Applications' }), expect.anything())
    const deprecations = warn.mock.calls.filter((args) => args.some((a) => /next\(\)|R0025/.test(String(a))))
    expect(deprecations).toEqual([])
  })
})
