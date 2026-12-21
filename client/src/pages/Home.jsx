
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Sparkles,
  Terminal,
  Database,
  Layers,
  BrainCircuit,
  Mail,
  Globe,
} from 'lucide-react'
import { motion } from 'framer-motion'

const projects = [
  {
    number: '01',
    category: 'AI + FULL STACK',
    title: 'JEV Market Radar',
    description:
      'An intelligent market research platform combining financial data, technical indicators and AI-powered market analysis.',
    tech: ['React', 'Node.js', 'MongoDB', 'AI'],
    icon: BrainCircuit,
    color: 'from-blue-600 to-indigo-600',
    href: '/projects',
  },
  {
    number: '02',
    category: 'FULL STACK',
    title: 'SprintBoard',
    description:
      'A project management application designed to organize tasks, manage projects and improve team workflows.',
    tech: ['React', 'Express', 'MongoDB'],
    icon: Layers,
    color: 'from-violet-600 to-purple-600',
    href: '/projects',
  },
  {
    number: '03',
    category: 'AI APPLICATION',
    title: 'Personal AI Assistant',
    description:
      'A bilingual personal assistant that can chat, respond with voice and perform useful desktop actions.',
    tech: ['React', 'Node.js', 'Ollama'],
    icon: Sparkles,
    color: 'from-cyan-600 to-blue-600',
    href: '/projects',
  },
]

const technologies = [
  'React.js',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
]

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function HeroIllustration() {
  return (
    <div className="relative mx-auto flex h-[390px] w-full max-w-[470px] items-center justify-center sm:h-[470px]">
      <div className="absolute h-[280px] w-[280px] rounded-full bg-blue-500/10 blur-3xl sm:h-[380px] sm:w-[380px]" />

      <div className="absolute h-[270px] w-[270px] rounded-full border border-blue-500/20 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 sm:h-[340px] sm:w-[340px]" />

      <div className="absolute h-[235px] w-[235px] rounded-full border border-blue-400/20 sm:h-[300px] sm:w-[300px]" />

      <div className="relative z-10 flex h-[260px] w-[230px] flex-col items-center justify-end overflow-hidden rounded-t-[110px] rounded-b-3xl border border-white/70 bg-gradient-to-b from-blue-200 to-blue-400 shadow-2xl shadow-blue-900/20 dark:border-blue-800 dark:from-blue-900 dark:to-indigo-950 sm:h-[320px] sm:w-[270px]">
        <div className="absolute top-8 h-28 w-28 rounded-[45%] bg-[#b97859] shadow-inner sm:h-32 sm:w-32">
          <div className="absolute -top-4 left-0 h-14 w-full rounded-t-full rounded-br-3xl bg-slate-950" />
          <div className="absolute left-6 top-[58px] h-1 w-3 rounded-full bg-slate-900" />
          <div className="absolute right-6 top-[58px] h-1 w-3 rounded-full bg-slate-900" />
          <div className="absolute bottom-5 left-1/2 h-2 w-5 -translate-x-1/2 rounded-full border-b-2 border-[#733f38]" />
        </div>

        <div className="relative z-10 h-36 w-60 rounded-t-[90px] bg-gradient-to-r from-slate-950 via-slate-800 to-slate-950 sm:h-44 sm:w-72">
          <div className="absolute left-1/2 top-12 -translate-x-1/2 text-3xl font-black text-blue-400">
            {'</>'}
          </div>
        </div>
      </div>

      <div className="absolute left-0 top-14 z-20 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-3 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:left-2">
        <Code2 className="text-blue-600" size={20} />
        <span className="text-xs font-bold">React.js</span>
      </div>

      <div className="absolute right-0 top-24 z-20 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-3 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:right-0">
        <Database className="text-green-600" size={20} />
        <span className="text-xs font-bold">MongoDB</span>
      </div>

      <div className="absolute bottom-16 left-0 z-20 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-3 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:left-0">
        <Terminal className="text-indigo-600" size={20} />
        <span className="text-xs font-bold">Node.js</span>
      </div>

      <div className="absolute bottom-20 right-0 z-20 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:right-0">
        <p className="text-[10px] font-medium text-slate-500">CURRENT FOCUS</p>
        <p className="mt-1 text-xs font-extrabold text-blue-600">Building with AI ✦</p>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950/30">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,#94a3b81a_1px,transparent_1px),linear-gradient(to_bottom,#94a3b81a_1px,transparent_1px)] [background-size:42px_42px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-4 px-5 py-14 sm:px-8 lg:min-h-[590px] lg:grid-cols-2 lg:py-12">
          <div className="relative z-10">
            <Reveal>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-bold text-green-700 dark:border-green-900 dark:bg-green-950/50 dark:text-green-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                Open to Opportunities
              </div>

              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-blue-600">
                HELLO, I'M
              </p>

              <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
                Abhishek
                <span className="block text-blue-600">Kumar.</span>
              </h1>

              <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-700 sm:text-3xl dark:text-slate-200">
                Full Stack <span className="text-blue-600">MERN</span> Developer
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-slate-600 sm:text-base dark:text-slate-400">
                I build modern web applications and explore the possibilities
                of AI. I enjoy turning ideas into practical digital products
                through clean code, creativity and continuous learning.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-1 hover:bg-blue-700"
                >
                  Explore My Work <ArrowRight size={17} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:-translate-y-1 hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  Let's Talk <ArrowUpRight size={17} />
                </Link>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <a
                  href="https://github.com/Abhishek-6377"
                  aria-label="GitHub"
                  className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <Code2 size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/abhishek-kumar-9b18692a7/"
                  aria-label="LinkedIn"
                  className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <Globe  size={18} />
                </a>
                <a
                  href="mailto:abhishekk63775200@gmail.com"
                  aria-label="Email"
                  className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <Mail size={18} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <HeroIllustration />
          </Reveal>
        </div>
      </section>

      {/* DEVELOPER SNAPSHOT */}
      <section className="relative z-10 mx-auto -mt-1 grid max-w-7xl grid-cols-2 border-y border-slate-200 bg-white px-5 py-7 sm:grid-cols-4 sm:px-8 dark:border-slate-800 dark:bg-slate-900">
        {[
          ['01', 'MCA Student', 'ICFAI University'],
          ['02', 'MERN Stack', 'Development'],
          ['03', 'AI Projects', 'Practical exploration'],
          ['04', 'India', 'Jaipur, Rajasthan'],
        ].map(([number, title, subtitle]) => (
          <div key={number} className="border-slate-200 px-4 py-3 sm:border-r dark:border-slate-800">
            <p className="text-xs font-bold text-blue-600">{number}</p>
            <h3 className="mt-2 text-sm font-extrabold">{title}</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
          </div>
        ))}
      </section>

      {/* TECHNOLOGIES */}
      <section className="border-b border-slate-200 bg-slate-50 py-8 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-9 gap-y-5 px-5 sm:px-8">
          <span className="text-xs font-extrabold tracking-widest text-slate-400">
            MY TOOLKIT
          </span>
          {technologies.map(tech => (
            <span key={tech} className="text-sm font-bold text-slate-600 dark:text-slate-300">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold tracking-[0.25em] text-blue-600">
                SELECTED WORK
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Projects I've <span className="text-blue-600">Built.</span>
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-500 dark:text-slate-400">
                A selection of projects where I've explored full-stack
                development, AI and practical problem-solving.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:gap-3"
            >
              View All Projects <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <Reveal key={project.number} delay={index * 0.1}>
                <article className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-900">
                  <div className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}>
                    <div className="absolute h-40 w-40 rounded-full border border-white/20" />
                    <div className="absolute h-28 w-28 rounded-full border border-white/20" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-xl backdrop-blur-sm transition group-hover:scale-110">
                      <Icon size={38} />
                    </div>
                    <span className="absolute left-5 top-5 text-xs font-bold text-white/70">
                      PROJECT {project.number}
                    </span>
                    <span className="absolute bottom-5 right-5 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[10px] font-bold text-white backdrop-blur">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-extrabold">{project.title}</h3>
                    <p className="mt-3 min-h-16 text-sm leading-7 text-slate-500 dark:text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map(tech => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-100 px-2.5 py-1.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={project.href}
                      className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-bold text-blue-600 dark:border-slate-800"
                    >
                      Explore Project
                      <ArrowUpRight size={18} className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="bg-slate-50 py-20 dark:bg-slate-900/60">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-950 p-10 text-white sm:p-14">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/20" />
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/20" />
              <Code2 size={50} className="relative" />
              <p className="relative mt-12 text-sm font-bold tracking-widest text-blue-200">
                MY DEVELOPMENT PHILOSOPHY
              </p>
              <h3 className="relative mt-4 text-3xl font-black leading-tight sm:text-4xl">
                Learn deeply.<br />Build thoughtfully.<br />Improve constantly.
              </h3>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-xs font-extrabold tracking-[0.25em] text-blue-600">
              GET TO KNOW ME
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              More than just <span className="text-blue-600">writing code.</span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-slate-600 dark:text-slate-400">
              I'm interested in understanding real problems and creating
              useful solutions through technology. My journey includes
              building MERN applications, exploring AI tools and continuously
              improving my development skills.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              More About Me <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-7 py-14 text-center text-white sm:px-14 sm:py-20">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/30 blur-[100px]" />
          <div className="relative">
            <p className="text-xs font-extrabold tracking-[0.3em] text-blue-400">
              HAVE A PROJECT IN MIND?
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">
              Let's create something
              <span className="block text-blue-400">meaningful together.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-400">
              I'm always interested in new opportunities, collaborations
              and interesting ideas.
            </p>
            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-500"
            >
              Get In Touch <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
