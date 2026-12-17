import { Outlet } from 'react-router-dom'
import { Footer } from '../components/layout/Footer'
import { Navigation } from '../components/layout/Navigation'

export function SiteLayout() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <Navigation />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
