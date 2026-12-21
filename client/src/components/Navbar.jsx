
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Sun, Moon, Download } from 'lucide-react'

const links = [
  ['Home', '/'],
  ['Projects', '/projects'],
  ['About', '/about'],
  ['Skills', '/skills'],
  ['Experience', '/experience'],
  ['Contact', '/contact'],
]

export default function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition hover:text-blue-600 ${
      isActive
        ? 'text-blue-600'
        : 'text-slate-600 dark:text-slate-300'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="text-3xl font-extrabold tracking-tighter text-blue-600"
        >
          AK<span className="text-slate-900 dark:text-white">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={linkClass}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setDark(!dark)}
            className="rounded-full border border-slate-200 p-2.5 transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Resume */}
          <a
            href="../../public/Resume.pdf"
            download
            className="hidden items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-xs font-bold text-white transition hover:bg-blue-600 sm:flex dark:bg-blue-600"
          >
            Download Resume
            <Download size={14} />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
