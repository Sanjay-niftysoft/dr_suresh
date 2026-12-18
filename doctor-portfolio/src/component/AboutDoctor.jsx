import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from '../Core/Header.jsx'
import Footer from '../Core/Footer.jsx'
import TextReveal from '../components/animations/TextReveal.jsx'
import { EASE_PREMIUM } from '../utils/animationVariants.js'
import SEO from '../components/seo/SEO.jsx'
import { seoData, SITE_URL } from '../data/seoData.js'
import AreasOfSpecialisation from './AreasOfSpecialisation.jsx'
import EducationalQualifications from './EducationalQualifications.jsx'
import ProfessionalMemberships from './ProfessionalMemberships.jsx'
import VisionMissionValues from './VisionMissionValues.jsx'

const appointmentUrl = 'https://drsureshoncologist.com/get-an-appointment/'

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
  { title: 'ACCORD Fellow', place: 'Sydney, Australia' },
  { title: 'MRCP SCE (UK)', place: 'Medical Oncology' },
  { title: 'CCEPC', place: 'Indian Association of Palliative Care, New Delhi' },
  { title: 'ECMO', place: 'European Certified Medical Oncologist' },
  { title: 'OCTT', place: 'Oncology Clinical Trials Training' },
]

function AboutDoctor() {
  const [heroVisible, setHeroVisible] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    if (heroVisible) return
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setHeroVisible(true))
    })
    return () => cancelAnimationFrame(raf)
  }, [heroVisible])

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#000000]">
      <SEO
        title={seoData.about.title}
        description={seoData.about.description}
        path={seoData.about.path}
        type={seoData.about.type}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Physician',
          name: 'Dr. Suresh Kumar Bondili',
          medicalSpecialty: 'Medical Oncology',
          url: `${SITE_URL}/about-doctor`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Chennai',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
          },
        }}
      />
      <Header />

      <main className="flex-1 pt-24">
        {/* 01. Page Hero Banner */}
        <motion.section
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: 'inset(0 0% 0 0)' }}
          transition={{ duration: 0.9, ease: EASE_PREMIUM }}
          className="relative flex min-h-[240px] w-full items-center bg-cover bg-center py-14 text-white md:min-h-[280px]"
          style={{ backgroundImage: "url('/demo/drsuresh/hero.png')" }}
        >
          <div className="section-inner relative z-10 text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              <TextReveal immediate delay={0.15} duration={0.75}>
                About Doctor
              </TextReveal>
            </h1>
            <motion.nav
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE_PREMIUM }}
              aria-label="Breadcrumb"
              className="mt-3 flex items-center justify-center gap-2 text-sm text-white/85"
            >
              <Link to="/" className="text-white/90 no-underline hover:text-white hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-white">About Doctor</span>
            </motion.nav>
          </div>
        </motion.section>

        {/* 02. Doctor Introduction / Hero Section */}
        <section className="w-full bg-white py-[50px]">
          <div className="mx-auto grid min-h-[480px] max-w-[1280px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-[1.22fr_1fr] md:px-8 lg:min-h-[520px]">
            {/* Left Content (55% on desktop) */}
            <div
              className="order-2 mx-auto max-w-[680px] text-center transition-all duration-[600ms] ease-out md:order-1 md:mx-0 md:text-left"
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? 'translateX(0)' : 'translateX(-24px)',
              }}
            >
              <p className="text-[14px] font-bold tracking-[0.14em] text-[#851C40] uppercase">
                ABOUT THE DOCTOR
              </p>
              <h1 className="mt-3 text-[38px] leading-[1.08] font-normal tracking-tight text-[#000000] md:text-[54px] lg:text-[72px]">
                <span className="lg:whitespace-nowrap">Dr. Suresh Kumar</span>
                <br />
                Bondili
              </h1>
              <p className="mt-4 text-[20px] font-medium text-[#111111] md:text-[24px]">
                Consultant Medical Oncologist
              </p>
              <div className="mx-auto my-5 h-[2px] w-20 bg-[#BD718C] md:mx-0" />
              <p className="text-[17px] leading-relaxed text-[#111111] md:text-[20px]">
                Dedicated to providing personalised, compassionate and evidence-based cancer care
                through advanced medical oncology and multidisciplinary treatment.
              </p>
              <div className="mt-7 flex justify-center md:justify-start">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 rounded-[10px] bg-burgundy px-6 py-3.5 text-[16px] font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#610f2b]"
                >
                  <span>Contact Us</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right Doctor Image (45% on desktop) */}
            <div
              className="order-1 flex justify-center transition-all duration-[600ms] ease-out md:order-2 md:justify-end"
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? 'translateX(0)' : 'translateX(24px)',
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: EASE_PREMIUM }}
                className="relative h-[280px] w-[280px] overflow-hidden rounded-full bg-[#E5F1FC] md:h-[360px] md:w-[360px] lg:h-[500px] lg:w-[500px]"
              >
                <motion.img
                  src="/demo/drsuresh/doctor.png"
                  alt="Dr. Suresh Kumar Bondili, Consultant Medical Oncologist"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: EASE_PREMIUM }}
                  className="h-full w-full translate-x-3 object-cover object-[88%_top]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 03. Educational Qualifications */}
        <EducationalQualifications />

        {/* 04. Professional Memberships */}
        

        {/* 05. Areas of Specialisation */}
        <AreasOfSpecialisation />

        {/* 05. Our Vision | Our Mission | Our Values */}
        <VisionMissionValues />

        {/* 06. Appointment CTA */}

        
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
              <a
                href={appointmentUrl}
                className="inline-flex items-center gap-2 rounded-[10px] bg-burgundy px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-ivory uppercase no-underline transition-colors hover:bg-[#610f2b]"
              >
                BOOK AN APPOINTMENT
              </a>
            </div>
          </div>
        </section>
      </main>

      <ProfessionalMemberships />   

      <Footer />
    </div>
  )
}

export default AboutDoctor
