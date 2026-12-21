
import { useState, useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProjectForm from './components/ProjectForm'

import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'
import Skills from './pages/Skills'
import Experience from './pages/Experience'
import Contact from './pages/Contact'

import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function AppLayout({ dark, setDark }) {
  const { pathname } = useLocation()

  const isAdminPage = pathname.startsWith('/admin')

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-white text-slate-950 transition-colors duration-300 dark:bg-slate-950 dark:text-white">

        <ScrollToTop />

        {!isAdminPage && (
          <Navbar dark={dark} setDark={setDark} />
        )}

        <Routes>

          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />

          {/* Admin Login */}
          <Route path="/admin" element={<AdminLogin />} />

          {/* Admin Dashboard */}
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          {/* Add New Project */}
          <Route
            path="/admin/projects/new"
            element={<ProjectForm />}
          />

          {/* Edit Existing Project */}
          <Route
            path="/admin/projects/edit/:id"
            element={<ProjectForm />}
          />

          {/* Not Found */}
          <Route
            path="*"
            element={
              <div className="flex min-h-[60vh] items-center justify-center px-5 text-center">
                <div>
                  <h1 className="text-5xl font-bold">404</h1>
                  <p className="mt-3 text-slate-500">
                    Page not found.
                  </p>
                </div>
              </div>
            }
          />

        </Routes>

        {!isAdminPage && <Footer />}

      </div>
    </div>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)

  return (
    <BrowserRouter>
      <AppLayout dark={dark} setDark={setDark} />
    </BrowserRouter>
  )
}
