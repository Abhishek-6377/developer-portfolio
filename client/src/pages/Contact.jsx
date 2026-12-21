
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  
  Code2,
  Globe,
  Send,
  MapPin,
  ArrowUpRight,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react'

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'abhishekk63775200@gmail.com',
    href: 'mailto:abhishekk63775200@gmail.com',
  },
  {
    icon: Code2,
    label: 'GitHub',
    value: 'Explore my repositories',
    href: 'https://github.com/Abhishek-6377',
  },
  {
    icon: Globe ,
    label: 'LinkedIn',
    value: 'Connect professionally',
    href: 'https://www.linkedin.com/in/abhishek-kumar-9b18692a7/',
  },
]

export default function Contact() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  

const handleSubmit = async (e) => {
  e.preventDefault();

  setStatus("loading");
  setFeedback("");

  try {
    const response = await fetch(
      "http://localhost:5000/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    setStatus("success");
    setFeedback(data.message);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

  } catch (err) {
    setStatus("error");
    setFeedback(
      err.message || "Unable to send your message. Please try again."
    );
  }
};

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
              Contact
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white md:text-7xl">
              Let's start a
              <br />
              <span className="text-blue-600">conversation.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
              Have a project idea, an opportunity, or just want to talk
              about technology? My inbox is open. Let's connect.
            </p>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </section>

      {/* Contact content */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
              <MessageCircle size={27} />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Let's talk about
              <br />
              something great.
            </h2>

            <p className="mt-5 max-w-md leading-7 text-slate-600 dark:text-slate-400">
              Whether you're looking to collaborate, have a question, or
              want to discuss an interesting idea, feel free to reach out.
            </p>

            <div className="mt-10 space-y-6">
              {contactDetails.map((item) => {
                const Icon = item.icon

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition group-hover:border-blue-600 group-hover:text-blue-600 dark:border-slate-800 dark:text-slate-400">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-1 break-all font-semibold text-slate-900 transition group-hover:text-blue-600 dark:text-white">
                        {item.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-slate-400 transition group-hover:text-blue-600"
                    />
                  </a>
                )
              })}
            </div>

            <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                <span className="text-sm font-semibold text-slate-800 dark:text-white">
                  Open to connecting
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Interested in meaningful projects, collaboration, and
                opportunities to learn and grow.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-950 md:p-10"
          >
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Send a message
              </p>
              <h2 className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">
                Tell me about your idea.
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={120}
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about your idea..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                />
                <p className="mt-2 text-right text-xs text-slate-400">
                  {form.message.length}/3000
                </p>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-3 rounded-xl p-4 text-sm ${
                    status === 'success'
                      ? 'bg-green-500/10 text-green-700 dark:text-green-400'
                      : 'bg-red-500/10 text-red-700 dark:text-red-400'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 size={19} className="shrink-0" />
                  ) : (
                    <AlertCircle size={19} className="shrink-0" />
                  )}
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Sending message...
                  </>
                ) : (
                  <>
                    Send message
                    <Send size={18} />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                Your message will be handled securely. Please don't include
                passwords or sensitive personal information.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Bottom section */}
      <section className="border-t border-slate-200 px-6 py-16 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <h3 className="text-xl font-bold text-slate-950 dark:text-white">
              Good things start with a conversation.
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Looking forward to hearing from you.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin size={16} />
            Jaipur, India
          </div>
        </div>
      </section>
    </main>
  )
}
