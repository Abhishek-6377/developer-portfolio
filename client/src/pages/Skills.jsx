
import { motion } from 'framer-motion'
import {
  Code2,
  Globe,
  Database,
  BrainCircuit,
  Wrench,
  Layers,
  Terminal,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const skillGroups = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'Building responsive and interactive user interfaces.',
    icon: Globe,
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Vite'],
  },
  {
    number: '02',
    title: 'Backend Development',
    description: 'Creating APIs and application logic behind the scenes.',
    icon: Terminal,
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    number: '03',
    title: 'Database & Storage',
    description: 'Working with data, database structures, and persistence.',
    icon: Database,
    skills: ['MongoDB', 'Mongoose'],
  },
  {
    number: '04',
    title: 'AI & Machine Learning',
    description: 'Exploring AI-powered applications and intelligent systems.',
    icon: BrainCircuit,
    skills: ['LLM Integration', 'Ollama', 'AI APIs', 'Prompt Engineering'],
  },
  {
    number: '05',
    title: 'Tools & Workflow',
    description: 'Tools that support development, testing, and collaboration.',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm'],
  },
  {
    number: '06',
    title: 'Development Concepts',
    description: 'Core concepts used to plan and structure applications.',
    icon: Layers,
    skills: ['Full Stack Development', 'API Integration', 'Responsive Design'],
  },
]

const learning = [
  'Building complete full-stack applications',
  'Improving backend architecture and API design',
  'Exploring practical AI and ML implementations',
  'Writing cleaner and more maintainable code',
]

export default function Skills() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="relative border-b border-slate-200 px-6 py-24 dark:border-slate-800 md:py-32">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              <span className="h-px w-8 bg-blue-600" />
              Skills & Technologies
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white md:text-7xl">
              The tools I use
              <br />
              to turn ideas into
              <span className="text-blue-600"> reality.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
              My technical toolkit covers frontend and backend development,
              databases, and AI-powered applications. I continue to expand
              it through hands-on projects and experimentation.
            </p>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </section>

      {/* Skill categories */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Technical toolkit
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
                Skills by category.
              </h2>
            </div>

            <p className="max-w-md leading-7 text-slate-600 dark:text-slate-400">
              Technologies and concepts I've explored through learning,
              experimentation, and project development.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((group, index) => {
              const Icon = group.icon

              return (
                <motion.article
                  key={group.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-950 dark:hover:shadow-black/20 md:p-8"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                      <Icon size={23} />
                    </div>

                    <span className="font-mono text-sm text-slate-400">
                      {group.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-slate-950 dark:text-white">
                    {group.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {group.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Learning section */}
      <section className="bg-slate-50 px-6 py-24 dark:bg-slate-900/50">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
              <Sparkles size={24} />
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Always improving
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
              Learning never
              <br />
              stops.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-slate-600 dark:text-slate-400">
              Technology changes constantly. I believe staying curious,
              practising consistently, and building real projects are
              essential parts of becoming a better developer.
            </p>
          </div>

          <div className="space-y-4">
            {learning.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-sm font-bold text-blue-600">
                  {index + 1}
                </span>

                <p className="font-medium leading-7 text-slate-700 dark:text-slate-300">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 p-8 dark:border-slate-800 md:p-14">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
                <Code2 size={17} />
                Put skills into action
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
                Skills matter.
                <br />
                Projects show them.
              </h2>

              <p className="mt-4 max-w-lg leading-7 text-slate-600 dark:text-slate-400">
                Explore the applications I've been working on and see how
                I put these technologies into practice.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore projects
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
