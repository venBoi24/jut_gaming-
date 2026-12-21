import { useSyncExternalStore } from 'react'

const reducedMotionQuery =
  typeof window === 'undefined' ? null : window.matchMedia('(prefers-reduced-motion: reduce)')
const reducedMotionListeners = new Set<() => void>()
const notifyReducedMotion = () => reducedMotionListeners.forEach((listener) => listener())

function subscribeReducedMotion(listener: () => void) {
  reducedMotionListeners.add(listener)
  if (reducedMotionListeners.size === 1) {
    reducedMotionQuery?.addEventListener('change', notifyReducedMotion)
  }

  return () => {
    reducedMotionListeners.delete(listener)
    if (reducedMotionListeners.size === 0) {
      reducedMotionQuery?.removeEventListener('change', notifyReducedMotion)
    }
  }
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => reducedMotionQuery?.matches ?? false,
    () => true,
  )
}
