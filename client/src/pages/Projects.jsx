
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Layers,
  Sparkles,
  Code2,
  ExternalLink,
  RefreshCw,
  FolderOpen,
} from 'lucide-react'

import { getPublishedProjects } from '../services/projectService'

const filters = ['All Projects', 'Full Stack', 'AI & Full Stack']

function ProjectVisual({ project, index }) {
  const gradients = [
    'from-blue-600 to-indigo-700',
    'from-violet-600 to-purple-700',
    'from-cyan-600 to-blue-700',
  ]

  const gradient = gradients[index % gradients.length]

  return (
    <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
      {project.coverImage?.url ? (
        <img
          src={project.coverImage.url}
          alt={project.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className={`relative flex h-full items-center justify-center bg-gradient-to-br ${gradient}`}>
          <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/20" />
          <div className="absolute -right-5 -top-9 h-48 w-48 rounded-full border border-white/20" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-md">
            {project.category?.includes('AI') ? (
              <Sparkles size={48} strokeWidth={1.5} />
            ) : (
              <Layers size={48} strokeWidth={1.5} />
            )}
          </div>
        </div>
      )}

      <span className="absolute left-6 top-6 rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-xs font-bold tracking-widest text-white backdrop-blur">
        PROJECT / {String(index + 1).padStart(2, '0')}
      </span>

      {project.featured && (
        <span className="absolute bottom-5 right-5 rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur">
          FEATURED PROJECT
        </span>
      )}
    </div>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects')
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const fetchProjects = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await getPublishedProjects()

        const projectList = Array.isArray(response)
          ? response
          : response.projects || response.data?.projects || []

        if (isMounted) {
          setProjects(projectList)
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load projects.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchProjects()

    return () => {
      isMounted = false
    }
  }, [])

  const categories = [
    'All Projects',
    ...new Set(projects.map(project => project.category).filter(Boolean)),
  ]

  const availableFilters = categories.length > 1
    ? categories
    : filters

  const filteredProjects = projects.filter(project => {
    return (
      activeFilter === 'All Projects' ||
      project.category === activeFilter
    )
  })

  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">

      {/* PAGE INTRO */}
      <section className="border-b border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-extrabold tracking-[0.3em] text-blue-600">
              MY PORTFOLIO
            </p>

            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-6xl dark:text-white">
              Projects & <span className="text-blue-600">Experiments.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-500 sm:text-base dark:text-slate-400">
              A collection of applications and experiments I've worked on.
              Each project represents an opportunity to learn, solve problems
              and build something useful.
            </p>

            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <p className="text-3xl font-black text-blue-600">
                  {String(projects.length).padStart(2, '0')}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Published Projects
                </p>
              </div>

              <div>
                <p className="text-3xl font-black text-blue-600">MERN</p>
                <p className="mt-1 text-xs text-slate-500">Primary Stack</p>
              </div>

              <div>
                <p className="text-3xl font-black text-blue-600">AI</p>
                <p className="mt-1 text-xs text-slate-500">
                  Exploration Focus
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECT LIST */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">

        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-blue-600">
              SELECTED WORK
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              Things I've built.
            </h2>
          </div>

          {!loading && projects.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {availableFilters.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2.5 text-xs font-bold transition ${
                    activeFilter === filter
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map(item => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800"
              >
                <div className="h-56 bg-slate-200 dark:bg-slate-800" />
                <div className="space-y-4 p-6">
                  <div className="h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-6 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-16 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="my-12 rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950/20">
            <p className="font-semibold text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* PROJECT CARDS */}
        {!loading && !error && (
          <motion.div
            layout
            className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  layout
                  key={project._id || project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-900"
                >
                  <ProjectVisual project={project} index={index} />

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[10px] font-extrabold tracking-widest text-blue-600">
                        {project.category?.toUpperCase()}
                      </span>

                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                        PUBLISHED
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-3 min-h-24 text-sm leading-7 text-slate-500 dark:text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {(project.technologies || []).map(tech => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-100 px-2.5 py-1.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {(project.githubUrl || project.liveUrl) && (
                      <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 py-3 text-xs font-bold transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700"
                          >
                            <Code2 size={15} />
                            GitHub
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-xs font-bold text-white transition hover:bg-blue-700"
                          >
                            Live Demo
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && projects.length === 0 && (
          <div className="py-24 text-center">
            <FolderOpen size={45} className="mx-auto text-slate-400" />

            <h3 className="mt-5 text-xl font-bold">
              Projects coming soon.
            </h3>

            <p className="mt-3 text-sm text-slate-500">
              I'm currently working on some interesting projects.
              Check back soon!
            </p>
          </div>
        )}

        {!loading && !error && projects.length > 0 && filteredProjects.length === 0 && (
          <div className="py-20 text-center text-slate-500">
            No projects found in this category.
          </div>
        )}
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-950 p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div>
            <p className="text-xs font-bold tracking-widest text-blue-400">
              HAVE AN IDEA?
            </p>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              Let's build something great.
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              I'm open to interesting projects and collaborations.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500"
          >
            Contact Me
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </main>
  )
}
