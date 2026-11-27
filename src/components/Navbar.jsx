import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BarChart3, Menu, X } from 'lucide-react'

const links = [
  { to: '/inicio', label: 'Inicio' },
  { to: '/entidades', label: 'Entidades y datos' },
  { to: '/dax-lab', label: 'DAX Lab' },
  { to: '/microtaller', label: 'Microtaller' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const cls = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:text-brand-700 hover:bg-slate-100'
    }`
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <NavLink to="/inicio" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="w-9 h-9 rounded-lg bg-brand-700 grid place-items-center text-white">
            <BarChart3 size={20} />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-brand-900">Banco de Datos Abiertos</span>
            <span className="block text-[11px] text-slate-500">UIFCE · UNAL · 2026-II</span>
          </span>
        </NavLink>
        <nav className="hidden md:flex items-center gap-1" aria-label="Principal">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={cls}>{l.label}</NavLink>
          ))}
        </nav>
        <button
          className="md:hidden p-2 rounded-lg hover:bg-slate-100"
          onClick={() => setOpen((o) => !o)}
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-slate-200 bg-white px-4 py-2 flex flex-col" aria-label="Móvil">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={cls} onClick={() => setOpen(false)}>{l.label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
