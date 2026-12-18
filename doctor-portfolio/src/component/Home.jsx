import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Core/Footer.jsx'
import Header from '../Core/Header.jsx'
import ExpertiseGallery from './ExpertiseGallery.jsx'
import ResearchPublications from './ResearchPublications.jsx'
import HomeGallerySection from './HomeGallerySection.jsx'
import SEO from '../components/seo/SEO.jsx'
import { seoData, SITE_URL } from '../data/seoData.js'
import '../App.css'

const appointmentUrl = '/appointment'
const profileUrl = '/about-doctor'
const specialisationsUrl = '/specialisations'

const expertise = [
  {
    id: 'breast-cancer',
    title: 'Breast Cancer',
    src: '/demo/drsuresh/SPECIALISED ONCOLOGY CARE/breastcanner.png',
    description:
      'Personalised medical oncology care for breast cancer, including hormone receptor-positive, HER2-positive and triple-negative subtypes. Treatment plans may combine chemotherapy, targeted therapy, hormonal therapy or immunotherapy tailored to your stage and health.',
    href: specialisationsUrl,
  },
  {
    id: 'lung-cancer',
    title: 'Lung Cancer',
    src: '/demo/drsuresh/SPECIALISED ONCOLOGY CARE/Lung Cancer.png',
    description:
      'Specialist assessment, molecular biomarker testing and evidence-based treatment planning for non-small cell and small cell lung cancer. Care includes targeted therapies, immunotherapy and chemotherapy coordinated with thoracic specialists.',
    href: specialisationsUrl,
  },
  {
    id: 'gastrointestinal-cancers',
    title: 'Gastrointestinal Cancers',
    src: '/demo/drsuresh/SPECIALISED ONCOLOGY CARE/lung.png',
    description:
      'Comprehensive care and treatment options for cancers affecting the digestive system, including colorectal, stomach, oesophageal, pancreatic and liver cancers, combining systemic therapy with multidisciplinary surgical and supportive care.',
    href: specialisationsUrl,
  },
  {
    id: 'head-and-neck-cancers',
    title: 'Head and Neck Cancers',
    src: '/demo/drsuresh/SPECIALISED ONCOLOGY CARE/Head and Neck Cancers.png',
    description:
      'Comprehensive guidance on diagnosis, staging and personalised treatment for cancers of the mouth, throat, voice box and related areas. Care may include chemotherapy, radiation, targeted therapy or immunotherapy, coordinated with surgeons and supportive specialists.',
    href: specialisationsUrl,
  },
]

/* ---------- Icons ---------- */
const iconProps = {
  'aria-hidden': true,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'h-6 w-6 shrink-0',
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <rect x="2.25" y="3.5" width="11.5" height="10.25" rx="1.5" />
      <path d="M5 2v3M11 2v3M2.5 6.25h11" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M13 6.75c0 3.25-5 7.25-5 7.25S3 10 3 6.75a5 5 0 1 1 10 0Z" />
      <circle cx="8" cy="6.5" r="1.5" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

function GraduationCapIcon() {
  return (
    <svg {...iconProps} viewBox="0 0 24 24">
      <path d="m2 9 10-5 10 5-10 5L2 9Z" />
      <path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg {...iconProps} viewBox="0 0 24 24">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />
    </svg>
  )
}

function AwardIcon() {
  return (
    <svg {...iconProps} viewBox="0 0 24 24">
      <path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8-4.3-4.1 5.9-.9L12 3Z" />
    </svg>
  )
}

function WalletIcon() {
  return (
    <svg {...iconProps} viewBox="0 0 24 24">
      <path d="M4 7a2 2 0 0 1 2-2h12v4M4 7v11a2 2 0 0 0 2 2h14V9H6a2 2 0 0 1-2-2Z" />
      <circle cx="16.5" cy="14.5" r="1" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg {...iconProps} viewBox="0 0 24 24">
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />
    </svg>
  )
}

function FlaskIcon() {
  return (
    <svg {...iconProps} viewBox="0 0 24 24">
      <path d="M9 3h6M10 3v6L4.5 18.5A1.5 1.5 0 0 0 5.8 21h12.4a1.5 1.5 0 0 0 1.3-2.5L14 9V3" />
      <path d="M7.5 15h9" />
    </svg>
  )
}

/* ---------- Data ---------- */
const practice = {
  type: 'Clinical practice',
  title: 'Consultant Medical Oncologist',
  place: 'Kauvery Hospital, Chennai',
}

const degrees = [
  {
    short: 'MBBS',
    field: 'Bachelor of Medicine, Bachelor of Surgery',
    place: 'Government Chengalpattu Medical College',
  },
  {
    short: 'MD',
    field: 'Internal Medicine',
    place: 'Madurai Medical College',
    note: 'Gold Medalist',
  },
  {
    short: 'DM',
    field: 'Medical Oncology',
    place: 'Tata Memorial Hospital, Mumbai',
  },
  {
    short: 'DrNB',
    field: 'Medical Oncology',
    place: 'National Board of Examinations in Medical Sciences, New Delhi',
  },
]

const certifications = [
  {
    title: 'ACCORD Fellow',
    place: 'Sydney, Australia',
  },
  {
    title: 'MRCP SCE (UK)',
    place: 'Medical Oncology',
  },
  {
    title: 'CCEPC',
    place: 'Indian Association of Palliative Care, New Delhi',
  },
  {
    title: 'ECMO',
    place: 'European Certified Medical Oncologist',
  },
  {
    title: 'OCTT',
    place: 'Oncology Clinical Trials Training',
  },
]

const reasons = [
  {
    title: 'Approachable',
    description:
      'Dr. Suresh Kumar is a consultant at Kauvery Hospital in Chennai, available 24/7 by phone for emergencies and online consultations.',
    Icon: PhoneIcon,
  },
  {
    title: 'Expertise',
    description:
      'With over 10 years of experience handling a wide range of cancers, Dr. Suresh Kumar is one of the finest oncologists in Chennai.',
    Icon: AwardIcon,
  },
  {
    title: 'Affordable',
    description: 'We strive to keep quality services within reach of everyone.',
    Icon: WalletIcon,
  },
  {
    title: 'Personalized Care',
    description:
      'Personalized treatment plans are tailored to your diagnosis, medical history, and needs to help you receive the best possible care.',
    Icon: HeartIcon,
  },
  {
    title: 'Access to Latest Treatments',
    description:
      'Access cutting-edge therapies, clinical trials, and advances in cancer treatment.',
    Icon: FlaskIcon,
  },
]

const services = [
  {
    name: 'Chemotherapy',
    image: '/demo/drsuresh/images/candidate-3.jpg',
    alt: 'A bright, modern treatment ward',
    to: '/services/chemotherapy',
  },
  {
    name: 'Immunotherapy',
    image: '/demo/drsuresh/images/candidate-11.jpg',
    alt: 'A doctor caring for a patient during a clinical visit',
    to: '/services/immunotherapy',
  },
  {
    name: 'Targeted Therapy',
    image: '/demo/drsuresh/images/targeted-therapy.jpg',
    alt: 'Scientific illustration of targeted treatment at a cellular level',
    to: '/services/targeted-therapy',
  },
  {
    name: 'Hormonal Therapy',
    image: '/demo/drsuresh/images/stock-infusion.jpg',
    alt: 'Medicine and a stethoscope on a clean white surface',
    to: '/services/hormonal-therapy',
  },
]

function TestimonialWidget() {
  useEffect(() => {
    let shadowObserver
    const widget = document.getElementById('widgetcraft-116')
    const applyTextColors = () => {
      const shadowRoot = widget?.shadowRoot
      if (!shadowRoot) return false

      if (!shadowObserver) {
        shadowObserver = new MutationObserver(applyTextColors)
        shadowObserver.observe(shadowRoot, { childList: true, subtree: true })
      }

      if (!shadowRoot.querySelector('[data-page-text-colors]')) {
        const style = document.createElement('style')
        style.dataset.pageTextColors = 'true'
        style.textContent =
          '.wc-title,.wc-count,.wc-author,.wc-text,.wc-posted{color:#000!important}'
        shadowRoot.appendChild(style)
      }

      return true
    }

    const existingScript = document.getElementById('widgetcraft-116-script')
    if (!existingScript) {
      const script = document.createElement('script')
      script.id = 'widgetcraft-116-script'
      script.src = 'https://backend.ormconsult.com/embed/widget.js'
      script.async = true
      script.dataset.widgetId = '116'
      script.dataset.apiBase = 'https://backend.ormconsult.com'
      document.body.appendChild(script)
    }

    let attempts = 0
    let interval
    if (!applyTextColors()) {
      interval = window.setInterval(() => {
        attempts += 1
        if (applyTextColors() || attempts >= 100) window.clearInterval(interval)
      }, 100)
    }

    return () => {
      if (interval) window.clearInterval(interval)
      shadowObserver?.disconnect()
    }
  }, [])

  return <div id="widgetcraft-116" className="testimonial-widget" />
}

const UserRoundOutlineIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
)

const MessageCircleOutlineIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
)

const HandshakeOutlineIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
    <path d="m21 3 1 11h-2" />
    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
    <path d="M3 4h8" />
  </svg>
)

const StethoscopeOutlineIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
    <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" />
    <circle cx="20" cy="10" r="2" />
  </svg>
)

const ClipboardListOutlineIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M12 11h4" />
    <path d="M12 16h4" />
    <path d="M8 11h.01" />
    <path d="M8 16h.01" />
  </svg>
)

const MicroscopeOutlineIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 18h8" />
    <path d="M3 22h18" />
    <path d="M14 22a7 7 0 1 0 0-14h-1" />
    <path d="M9 14h2" />
    <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
    <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
  </svg>
)

const HeartHandshakeOutlineIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
    <path d="m18 15-2-2" />
    <path d="m15 18-2-2" />
  </svg>
)

const OpenBookOutlineIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
)

const whyChooseItems = [
  { label: 'Personalised Care', text: 'Treatment shaped around your diagnosis, health and goals.', Icon: UserRoundOutlineIcon },
  { label: 'Clear Explanations', text: 'Your diagnosis and options explained in simple language.', Icon: MessageCircleOutlineIcon },
  { label: 'Shared Decisions', text: 'You and your family are part of every treatment choice.', Icon: HandshakeOutlineIcon },
  { label: 'Oncology Expertise', text: 'Over 10 years of experience across a wide range of cancers.', Icon: StethoscopeOutlineIcon },
  { label: 'Treatment Planning', text: 'Evidence-based plans with a clear path for each stage.', Icon: ClipboardListOutlineIcon },
  { label: 'Clinical Trials', text: 'Access to the latest therapies and ongoing research.', Icon: MicroscopeOutlineIcon },
  { label: 'Palliative Care', text: 'Comfort, symptom relief and support at every step.', Icon: HeartHandshakeOutlineIcon },
  { label: 'Patient Education', text: 'Guidance that helps you understand and manage your care.', Icon: OpenBookOutlineIcon },
]

function WhyChooseCard({ label, text, Icon }) {
  return (
    <li className="group flex flex-col items-start gap-4 rounded-xl border border-burgundy/10 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-burgundy hover:bg-burgundy hover:shadow-[0_16px_32px_rgba(110,20,50,0.22)]">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5E9EC] text-burgundy transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white [&_svg]:h-7 [&_svg]:w-7">
        <Icon />
      </span>
      <div>
        <h3 className="text-[17px] leading-snug font-semibold text-ink transition-colors duration-300 group-hover:text-white">
          {label}
        </h3>
        <p className="mt-1.5 text-[14px] leading-[1.55] text-ink/70 transition-colors duration-300 group-hover:text-white/85">
          {text}
        </p>
      </div>
    </li>
  )
}

function Home() {
  const [heroVisible, setHeroVisible] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )
  const [expCount, setExpCount] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 10
      : 0
  )

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setHeroVisible(true)
      setExpCount(10)
      return
    }

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setHeroVisible(true))
    })

    const duration = 1600
    const start = performance.now()
    let countRaf
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setExpCount(Math.round(eased * 10))
      if (progress < 1) {
        countRaf = requestAnimationFrame(tick)
      }
    }
    countRaf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(countRaf)
    }
  }, [])

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll(
        '.homepage main section:not(#research-publications):not(#home) h1, ' +
          '.homepage main section:not(#research-publications):not(#home) h2, ' +
          '.homepage main section:not(#research-publications):not(#home) h3, ' +
          '.homepage main section:not(#research-publications):not(#home) p, ' +
          '.homepage main section:not(#research-publications):not(#home) img, ' +
          '.homepage main section:not(#research-publications):not(#home) article, ' +
          '.homepage main section:not(#research-publications):not(#home) li, ' +
          '.homepage main section:not(#research-publications):not(#home) dl > div'
      )
    )

    if (!targets.length) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      targets.forEach((el) => el.classList.add('is-revealed'))
      return
    }

    targets.forEach((el) => el.classList.add('reveal-item'))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="homepage">
      <SEO title={seoData.home.title} description={seoData.home.description} path={seoData.home.path} schema={{ '@context': 'https://schema.org', '@type': 'Physician', name: 'Dr. Suresh Kumar Bondili', medicalSpecialty: 'Medical Oncology', url: SITE_URL, address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' } }} />
      <Header />
      <section id="home" className="hero relative isolate overflow-hidden text-white">

        <div className="hero-content">
          <div className="hero-copy">
            <p
              className="eyebrow transition-all duration-[900ms] ease-out"
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? 'translateY(0)' : 'translateY(16px)',
              }}
            >
              MEDICAL ONCOLOGIST IN CHENNAI
            </p>
            <h1 className="hero-title">
              <span
                className="transition-all duration-[900ms] ease-out"
                style={{
                  opacity: heroVisible ? 1 : 0,
                  transform: heroVisible ? 'translateY(0)' : 'translateY(16px)',
                }}
              >
                CANCER CARE
              </span>
              <span
                className="headline-second transition-all duration-[900ms] ease-out"
                style={{
                  transitionDelay: '140ms',
                  opacity: heroVisible ? 1 : 0,
                  transform: heroVisible ? 'translateY(0)' : 'translateY(16px)',
                }}
              >
                <img
                  src="/demo/drsuresh/title-detail.png"
                  alt=""
                  tabIndex={0}
                  className="hero-thumb"
                />
                <span className="relative z-10">DESIGNED</span>
              </span>
              <span
                className="transition-all duration-[900ms] ease-out"
                style={{
                  transitionDelay: '280ms',
                  opacity: heroVisible ? 1 : 0,
                  transform: heroVisible ? 'translateY(0)' : 'translateY(16px)',
                }}
              >
                AROUND YOU
              </span>
            </h1>

            <div
              className="hero-actions flex flex-wrap items-center gap-3 transition-all duration-[900ms] ease-out"
              style={{
                transitionDelay: '420ms',
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? 'translateY(0)' : 'translateY(16px)',
              }}
            >
              <Link className="action-button action-primary" to={appointmentUrl}>
                <CalendarIcon />
                BOOK AN APPOINTMENT
              </Link>
              <Link className="action-button action-secondary" to={profileUrl}>
                <PinIcon />
                MEET DR. SURESH
              </Link>
            </div>

            <p
              className="hero-description transition-all duration-[900ms] ease-out"
              style={{
                transitionDelay: '560ms',
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? 'translateY(0)' : 'translateY(16px)',
              }}
            >
              Dr. Suresh Kumar Bondili helps you understand your diagnosis, explore your treatment
              options, and choose a care plan that fits your needs.
            </p>
          </div>

          <div className="mobile-portrait" role="img" aria-label="Dr. Suresh Kumar Bondili" />

          <dl className="credentials">
            <div>
              <dt className="tabular-nums" aria-label="10+ years of experience">
                {expCount}+
              </dt>
              <dd>Years of experience</dd>
            </div>
            <div
              className="transition-opacity duration-[900ms] ease-out"
              style={{ transitionDelay: '200ms', opacity: heroVisible ? 1 : 0 }}
            >
              <dt>DM</dt>
              <dd>
                Medical Oncology,
                <br />
                Tata Memorial Hospital
              </dd>
            </div>
            <div
              className="transition-opacity duration-[900ms] ease-out"
              style={{ transitionDelay: '340ms', opacity: heroVisible ? 1 : 0 }}
            >
              <dt>DrNB</dt>
              <dd>Medical Oncology</dd>
            </div>
            <div
              className="transition-opacity duration-[900ms] ease-out"
              style={{ transitionDelay: '480ms', opacity: heroVisible ? 1 : 0 }}
            >
              <dt>ECMO</dt>
              <dd>
                European Certified
                <br />
                Medical Oncologist
              </dd>
            </div>
          </dl>
        </div>

        <Footer />
      </section>

      <main className="homepage-content">
        <section id="biography" className="content-section biography-section">
          <div className="section-inner biography-layout">
            <div className="biography-portrait">
              <img
                src="/demo/drsuresh/about-us.png"
                alt="Dr. Suresh Kumar Bondili, medical oncologist"
                loading="lazy"
              />
              <span className="portrait-caption">Dr. Suresh Kumar Bondili</span>
            </div>
            <div className="biography-copy">
              <p className="section-kicker">ABOUT THE DOCTOR</p>
              <h2>Dr. Suresh Kumar Bondili</h2>
              <p className="section-subtitle">Medical Oncologist in Chennai</p>
              <span className="pink-rule" />
              <p>
                A cancer diagnosis can bring many questions. Dr. Suresh Kumar Bondili helps
                patients understand their diagnosis, consider treatment options and plan the next
                steps with clarity and care.
              </p>
              <p>
                His medical oncology training includes a DM from Tata Memorial Hospital, Mumbai.
                Care is shaped around each person, with time for clear explanations and shared
                decisions.
              </p>
              <Link className="text-link" to={profileUrl}>
                Learn more about Dr. Suresh <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        <section id="expertise" className="content-section expertise-section">
          <div className="section-inner">
            <ExpertiseGallery cards={expertise} />
          </div>
        </section>

        <section id="services" className="content-section services-section">
          <div className="section-inner">
            <div className="section-heading services-heading">
              <p className="section-kicker">TREATMENT OPTIONS</p>
              <h2>Services</h2>
              <p>Treatment recommendations are made with your diagnosis and goals in mind.</p>
            </div>
            <div className="service-grid">
              {services.map(({ name, image, alt, to }) => (
                <Link className="service-card" to={to} key={name}>
                  <div className="service-image">
                    <img src={image} alt={alt} loading="lazy" />
                    <span className="service-arrow">
                      <ArrowIcon />
                    </span>
                  </div>
                  <h3>{name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="professional-work" className="content-section professional-work-section">
          <div className="section-inner">
            <header className="professional-intro">
              <p className="section-kicker">TRAINING &amp; PRACTICE</p>
              <h2 className="!font-[Arial,sans-serif] !text-[42px] !font-normal !leading-[1.2] !tracking-normal">
                <span className="!font-normal !tracking-normal">Professional</span>{' '}
                <span className="!font-normal !tracking-normal">work</span>
              </h2>
              <p>
                Training in general medicine, medical oncology, palliative care and clinical trials,
                now put into practice at Kauvery Hospital, Chennai.
              </p>
            </header>

            <div className="professional-stack">
              <article className="practice-panel professional-card-experience">
                <div className="practice-summary">
                  <p className="professional-label">{practice.type}</p>
                  <h3>{practice.title}</h3>
                  <p>{practice.place}</p>
                </div>
                <div className="practice-experience">
                  <strong>10+</strong>
                  <span>years of experience</span>
                </div>
              </article>

              <section className="credential-group credential-panel professional-card-degrees" aria-labelledby="degrees-heading">
                <h3 id="degrees-heading" className="credential-heading">
                  <GraduationCapIcon />
                  Degrees
                </h3>
                <p className="compact-credential-line">
                  MBBS, MD (Gold Medalist), DM, DrNB Medical Oncology
                </p>
              </section>

              <section className="credential-group credential-panel professional-card-certifications" aria-labelledby="fellowships-heading">
                <h3 id="fellowships-heading" className="credential-heading">
                  <AwardIcon />
                  Fellowships &amp; certifications
                </h3>
                <p className="compact-credential-line">
                  ACCORD Fellow, MRCP SCE (UK), CCEPC, ECMO, OCTT
                </p>
              </section>
            </div>
          </div>
        </section>

        <ResearchPublications />

        {/* ===== Why Choose Us (Tailwind) ===== */}
        <section id="why-choose-us" className="w-full bg-[#F5E9EC] py-16 lg:py-20">
          <div className="section-inner grid items-center gap-10 lg:grid-cols-[340px_1fr] lg:gap-14">
            {/* Intro */}
            <div>
              <div className="mb-4 h-[3px] w-12 bg-burgundy" />
              <p className="text-xs font-bold tracking-[0.18em] text-burgundy uppercase">
                Why Choose Us
              </p>
              <h2 className="mt-2 font-[Arial,sans-serif] text-[42px] font-normal leading-[1.2] text-ink">
                Care that puts <span className="text-burgundy">you first</span>
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-ink/80">
                Dr. Suresh takes time to explain your diagnosis, discuss your treatment options,
                and plan your care with you and your family.
              </p>
              <Link className="action-button action-primary mt-6 inline-flex" to={appointmentUrl}>
                <CalendarIcon />
                BOOK AN APPOINTMENT
              </Link>
            </div>

            {/* Cards */}
            <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 xl:grid-cols-4">
              {whyChooseItems.map((item) => (
                <WhyChooseCard key={item.label} {...item} />
              ))}
            </ul>
          </div>
        </section>

        <section
          id="appointment"
          className="relative w-full overflow-hidden bg-cover bg-center py-16 md:py-20"
          style={{ backgroundImage: "url('/demo/drsuresh/cta.png')" }}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
          <div className="section-inner relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-[600px] text-left">
              <p className="text-xs font-bold tracking-[0.18em] text-[#f3b6c8] uppercase">
                HERE WHEN YOU NEED US
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-5xl">
                Meet Dr. Suresh
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white md:text-lg">
                Start a conversation about your diagnosis, treatment options and the care that feels
                right for you.
              </p>
            </div>
            <div className="shrink-0">
              <Link className="action-button action-primary" to={appointmentUrl}>
                <CalendarIcon />
                BOOK AN APPOINTMENT
              </Link>
            </div>
          </div>
        </section>

        <HomeGallerySection />
      </main>
      <Footer />
    </div>
  )
}

export default Home