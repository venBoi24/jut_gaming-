
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error('Missing Supabase environment variables.')
}

// Sessions last only as long as the tab. A key per tab also stops supabase-js
// from broadcasting one tab's session to the others.
function sessionAuthOptions() {
  try {
    const tabStorage = window.sessionStorage
    let tabId = tabStorage.getItem('jut-auth-tab')
    if (!tabId) {
      tabId = crypto.randomUUID()
      tabStorage.setItem('jut-auth-tab', tabId)
    }
    return { storage: tabStorage, storageKey: `jut-auth-${tabId}` }
  } catch {
    return { persistSession: false }
  }
}

// Remove long-lived sessions saved by earlier releases.
try {
  Object.keys(window.localStorage)
    .filter((key) => /^sb-.+-auth-token/.test(key))
    .forEach((key) => window.localStorage.removeItem(key))
} catch {
  // Storage is unavailable, so there is nothing to remove.
}

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
  { auth: {
    ...sessionAuthOptions(),
    detectSessionInUrl: typeof window !== 'undefined'
      && window.location.pathname === '/auth/callback'
      && new URLSearchParams(window.location.search).get('flow') === 'google'
      ? false
      : (url, params) => (
      !(url.pathname === '/auth/callback' && params.type === 'signup')
      && Boolean(params.access_token || params.error || params.error_description || params.error_code)
    ),
  } },
)
