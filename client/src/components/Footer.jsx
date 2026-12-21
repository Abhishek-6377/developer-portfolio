import { Link } from 'react-router-dom'
import { ArrowUp, Code2, Globe , Mail } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 sm:flex-row lg:px-8">

        <Link to="/" className="text-2xl font-extrabold text-blue-600">
          AK.
        </Link>

        <p className="text-xs text-slate-500">
          Abhishek Kumar © {new Date().getFullYear()}. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <a href="https://github.com/Abhishek-6377" aria-label="GitHub"><Code2 size={19} /></a>
          <a href="https://www.linkedin.com/in/abhishek-kumar-9b18692a7/" aria-label="LinkedIn"><Globe  size={18} /></a>
          <a href="mailto:abhishekk63775200@gmail.com" aria-label="Email"><Mail size={18} /></a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1 text-xs font-bold text-blue-600"
          >
            Back to Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}