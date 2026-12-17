import { Gamepad2, Menu } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Games', to: '/games' },
  { label: 'Videos', to: '/videos' },
  { label: 'Mods', to: '/mods' },
  { label: 'Setup', to: '/setup' },
]

export function Navigation() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3 font-display text-xl uppercase tracking-wider">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-acid text-ink">
            <Gamepad2 size={22} strokeWidth={2.5} />
          </span>
          JUT Gaming
        </Link>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md border border-white/15 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <Menu size={20} />
        </button>

        <div className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-20 flex-col gap-1 border-b border-white/10 bg-ink p-6 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-bold uppercase tracking-widest transition ${
                  isActive ? 'bg-acid text-ink' : 'text-white/70 hover:text-acid'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
