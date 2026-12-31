export type TurnstileRenderOptions = {
  sitekey: string
  action: 'page_view' | 'sign_up' | 'sign_in' | 'account_email'
  execution?: 'render' | 'execute'
  appearance?: 'always' | 'interaction-only'
  theme?: 'dark'
  size?: 'normal' | 'flexible' | 'compact'
  retry?: 'auto'
  'retry-interval'?: number
  callback: (token: string) => void
  'error-callback': (errorCode: string) => void
  'expired-callback': () => void
}

export type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string
  execute: (widgetId: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

let turnstileLoader: Promise<TurnstileApi> | null = null

export function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (turnstileLoader) return turnstileLoader

  turnstileLoader = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.defer = true
    script.onload = () => {
      if (window.turnstile) {
        resolve(window.turnstile)
      } else {
        turnstileLoader = null
        script.remove()
        reject(new Error('Turnstile did not initialize.'))
      }
    }
    script.onerror = () => {
      turnstileLoader = null
      script.remove()
      reject(new Error('Turnstile could not be loaded.'))
    }
    document.head.append(script)
  })
  return turnstileLoader
}
