
import { motion } from 'framer-motion'
import {
  ArrowRight,
  GraduationCap,
  Code2,
  Lightbulb,
  Target,
  Rocket,
  Heart,
  Laptop,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const values = [
  {
    icon: Lightbulb,
    title: 'Curiosity first',
    description:
      'I enjoy exploring new technologies, understanding how things work, and finding better ways to solve problems.',
  },
  {
    icon: Target,
    title: 'Problem solving',
    description:
      'I focus on building practical solutions that address real-world problems rather than coding just for the sake of it.',
  },
  {
    icon: Rocket,
    title: 'Continuous growth',
    description:
      'Every project is an opportunity to learn something new, improve my skills, and become a better developer.',
  },
]

const interests = [
  'Artificial Intelligence',
  'Machine Learning',
  'Full Stack Development',
  'Backend Engineering',
  'Problem Solving',
  'Building Useful Products',
]

const journey = [
  {
    year: 'Currently',
    title: 'Master of Computer Applications',
    place: 'ICFAI University, Jaipur',
    description:
      'Developing my understanding of computer applications, software development, and emerging technologies.',
  },
]

export default function About() {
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
              Get to know me
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white md:text-7xl">
              More than just
              <span className="text-blue-600"> code.</span>
              <br />
              A mind that loves
              <br className="hidden md:block" /> to build.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
              I'm a developer and technology enthusiast who enjoys turning
              ideas into useful digital experiences. I believe in learning by
              building, experimenting, and solving meaningful problems.
            </p>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </section>

      {/* Story */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              My story
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
              Learning, building
              <br />
              and exploring.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600 dark:text-slate-400">
              <p>
                My journey in technology is driven by curiosity and a desire
                to understand how software can make everyday tasks easier.
              </p>

              <p>
                I enjoy working across the development process—from thinking
                about an idea and designing its structure to writing code,
                connecting APIs, and bringing the final product to life.
              </p>

              <p>
                Along the way, I've explored full-stack development and AI
                projects, learning through practical implementation and
                debugging real challenges.
              </p>

              <p>
                I'm still growing as a developer, and that's what makes the
                journey exciting. My goal is to keep improving while building
                products that are genuinely useful.
              </p>
            </div>
          </motion.div>

          {/* Visual card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900 md:p-10">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Code2 size={23} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Developer mindset
                </span>
              </div>

              <div className="mt-12 space-y-5">
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950">
                  <p className="text-xs text-slate-400">01 / THINK</p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                    Understand the problem.
                  </h3>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950">
                  <p className="text-xs text-slate-400">02 / BUILD</p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                    Turn ideas into reality.
                  </h3>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950">
                  <p className="text-xs text-slate-400">03 / IMPROVE</p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                    Learn and make it better.
                  </h3>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-600/20">
              <Heart size={25} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 px-6 py-24 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              What drives me
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
              Principles behind
              <br />
              my work.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {values.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Education
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
                The learning
                <br />
                journey.
              </h2>
              <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
                Building a strong foundation while exploring the technologies
                shaping the future.
              </p>
            </div>

            <div className="space-y-6">
              {journey.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-7 dark:border-slate-800 md:p-9"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                      <GraduationCap size={24} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-blue-600">
                        {item.year}
                      </p>
                      <h3 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-medium text-slate-500 dark:text-slate-400">
                        {item.place}
                      </p>
                      <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="border-y border-slate-200 px-6 py-24 dark:border-slate-800">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Areas of interest
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-5xl">
              Things I love
              <br />
              exploring.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl rounded-3xl bg-blue-600 px-8 py-14 text-white md:px-14 md:py-16">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div>
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-blue-100">
                <Laptop size={17} />
                Let's connect
              </div>

              <h2 className="max-w-xl text-3xl font-bold tracking-tight md:text-5xl">
                Have an idea?
                <br />
                Let's build something.
              </h2>

              <p className="mt-5 max-w-lg leading-7 text-blue-100">
                I'm always interested in connecting with people, discussing
                ideas, and exploring opportunities to learn and build.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Get in touch
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
