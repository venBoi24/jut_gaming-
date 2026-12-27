import { Settings, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
  { label: 'My Profile', to: '/account/profile', icon: UserRound },
  { label: 'Account Settings', to: '/account/settings', icon: Settings },
]

export function AccountNavigation() {
  return <nav aria-label="Account navigation" className="mt-6 grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-[#15151e]/80 p-1.5 backdrop-blur-md sm:gap-2 sm:p-2">
    {links.map(({ label, to, icon: Icon }) => <NavLink key={to} to={to} className={({ isActive }) => `flex min-h-11 items-center justify-center gap-1 rounded-xl px-1 text-center text-[9px] font-black uppercase leading-tight tracking-[.04em] transition-colors sm:gap-2 sm:px-3 sm:text-[10px] sm:tracking-[.08em] ${isActive ? 'bg-brand text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}><Icon size={15} aria-hidden="true" />{label}</NavLink>)}
  </nav>
}
