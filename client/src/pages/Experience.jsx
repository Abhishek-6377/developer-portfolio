
import { motion } from 'framer-motion'
import {
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  BrainCircuit,
  Rocket,
  ArrowUpRight,
  
} from 'lucide-react'
import { Link } from 'react-router-dom'

const experiences = [
  {
    type: 'Education',
    period: 'Currently pursuing',
    title: 'Master of Computer Applications',
    organization: 'ICFAI University, Jaipur',
    description:
      'Building a foundation in computer applications while developing practical skills in programming, software development, and emerging technologies.',
    icon: GraduationCap,
    tags: ['Computer Applications', 'Programming', 'Software Development'],
  },
  {
    type: 'Personal Project',
    period: 'Project development',
    title: 'JEV Market Radar',
    organization: 'AI-powered market intelligence platform',
    description:
      'Developed a market analysis prototype combining financial data, technical indicators, news insights, and AI-powered analysis to support market research.',
    icon: BrainCircuit,
    tags: ['React', 'Node.js', 'MongoDB', 'AI Integration'],
  },
  {
    type: 'Personal Project',
    period: 'Project development',
    title: 'SprintBoard',
    organization: 'Project management application',
    description:
      'Worked on a full-stack project management application, exploring backend APIs, authentication, database integration, and frontend-backend communication.',
    icon: Code2,
    tags: ['React', 'Express.js', 'MongoDB', 'REST API'],
  },
  {
    type: 'Personal Project',
    period: 'Project development',
    title: 'Personal AI Assistant',
    organization: 'Local AI-powered assistant',
    description:
      'Built a personal assistant prototype using a local language model, with chat functionality, voice interaction, and Windows application-launching capabilities.',
    icon: Rocket,
    tags: ['React', 'Node.js', 'Ollama', 'Voice AI'],
  },
]

const highlights = [
  {
    number: '01',
    title: 'Learn by building',
    description:
      'I prefer practical learning through real projects, experimentation, and solving development challenges.',
  },
  {
    number: '02',
    title: 'Explore new technology',
    description:
      'I enjoy exploring full-stack development, AI integrations, and tools that can improve digital experiences.',
  },
  {
    number: '03',
    title: 'Keep improving',
    description:
      'I treat debugging, feedback, and every new challenge as opportunities to become a stronger developer.',
  },
]

export default function Experience() {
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
              Experience & Journey
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white md:text-7xl">
              Every project
              <br />
              is a step
              <span className="text-blue-600"> forward.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
              My journey is shaped by continuous learning and hands-on
              development. Here's a look at my education and the projects
              I've explored along the way.
            </p>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </section>

      {/* Timeline */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              My journey
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
              Education & projects.
            </h2>
          </div>

          <div className="relative ml-3 space-y-8 border-l border-slate-200 pl-8 dark:border-slate-800 md:ml-6 md:pl-12">
            {experiences.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="relative rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-blue-500/50 dark:border-slate-800 dark:bg-slate-950 md:p-9"
                >
                  <div className="absolute -left-[42px] top-9 flex h-5 w-5 items-center justify-center rounded-full border-4 border-white bg-blue-600 dark:border-slate-950 md:-left-[59px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </div>

                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                        <Icon size={23} />
                      </div>

                      <div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                          {item.type}
                        </span>

                        <h3 className="mt-2 text-xl font-bold text-slate-950 dark:text-white md:text-2xl">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <span className="w-fit shrink-0 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-7 max-w-3xl leading-7 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-slate-50 px-6 py-24 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              My approach
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
              Growing with every
              <br />
              challenge.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-950"
              >
                <span className="font-mono text-sm text-blue-600">
                  {item.number}
                </span>

                <h3 className="mt-7 text-xl font-bold text-slate-950 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl rounded-3xl bg-blue-600 p-8 text-white md:p-14">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-blue-100">
                <BriefcaseBusiness size={17} />
                What's next?
              </div>

              <h2 className="max-w-xl text-3xl font-bold tracking-tight md:text-5xl">
                The journey continues.
              </h2>

              <p className="mt-5 max-w-lg leading-7 text-blue-100">
                I'm interested in learning, collaborating, and exploring
                opportunities where I can contribute and grow.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Let's connect
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
