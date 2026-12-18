import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../Core/Header.jsx'
import Footer from '../Core/Footer.jsx'

const DocumentIcon = () => (
  <svg
    width="56"
    height="56"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="13" y2="17" />
  </svg>
)

function UnderConstruction({ sectionName }) {
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    window.scrollTo(0, 0)
    if (visible) return
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true))
    })
    return () => cancelAnimationFrame(raf)
  }, [sectionName, visible])

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <Header />

      <main className="flex flex-1 items-center justify-center px-6 pt-28 pb-20">
        <div
          className="mx-auto flex max-w-[560px] flex-col items-center text-center transition-opacity duration-500 ease-out"
          style={{ opacity: visible ? 1 : 0 }}
        >
          <div className="text-burgundy">
            <DocumentIcon />
          </div>

          <div className="mt-4 flex items-center gap-2" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-burgundy animate-pulse motion-reduce:animate-none" />
            <span
              className="h-2 w-2 rounded-full bg-burgundy animate-pulse motion-reduce:animate-none"
              style={{ animationDelay: '250ms' }}
            />
            <span
              className="h-2 w-2 rounded-full bg-burgundy animate-pulse motion-reduce:animate-none"
              style={{ animationDelay: '500ms' }}
            />
          </div>

          <h1 className="mt-7 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {sectionName} is under construction.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
            We’re preparing this section. In the meantime, you can return to the homepage or book
            an appointment with Dr. Suresh.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-burgundy px-6 py-3 text-sm font-semibold tracking-wide text-ivory no-underline transition-colors hover:bg-[#610f2b]"
            >
              Back to Home
            </Link>
            <Link
              to="/appointment"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-burgundy/40 bg-white px-6 py-3 text-sm font-semibold tracking-wide text-burgundy no-underline transition-colors hover:border-burgundy hover:bg-burgundy/5"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default UnderConstruction
