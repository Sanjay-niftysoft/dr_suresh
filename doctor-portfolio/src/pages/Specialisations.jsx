import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import Header from '../Core/Header.jsx'
import Footer from '../Core/Footer.jsx'
import { specialisations } from '../data/data.js'
import BreastCancerSection from '../components/specialisations/BreastCancerSection.jsx'
import GastrointestinalSection from '../components/specialisations/GastrointestinalSection.jsx'
import HeadNeckSection from '../components/specialisations/HeadNeckSection.jsx'
import LungCancerSection from '../components/specialisations/LungCancerSection.jsx'
import DefaultSpecialisationSection from '../components/specialisations/DefaultSpecialisationSection.jsx'
import TextReveal from '../components/animations/TextReveal.jsx'
import FadeUp from '../components/animations/FadeUp.jsx'
import FadeRight from '../components/animations/FadeRight.jsx'
import { EASE_PREMIUM } from '../utils/animationVariants.js'
import SEO from '../components/seo/SEO.jsx'
import { seoData, SITE_URL } from '../data/seoData.js'

const layoutMap = {
  ribbon: BreastCancerSection,
  'anatomy-center': GastrointestinalSection,
  'numbered-list': HeadNeckSection,
  timeline: LungCancerSection,
}

function Specialisations() {
  const { hash } = useLocation()
  const [activeSectionId, setActiveSectionId] = useState(
    () => hash.replace('#', '') || specialisations[0]?.id || ''
  )

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '')
      const el = document.getElementById(targetId)
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [hash])

  useEffect(() => {
    const elements = specialisations
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target?.id) {
          setActiveSectionId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0.15, 0.35, 0.6] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#252525]">
        <SEO
          title={seoData.specialisations.title}
          description={seoData.specialisations.description}
          path={seoData.specialisations.path}
          schema={{
            '@context': 'https://schema.org',
            '@type': 'MedicalWebPage',
            name: 'Cancer Specialisations in Chennai',
            description: seoData.specialisations.description,
            url: `${SITE_URL}/specialisations`,
          }}
        />
        <Header activeSpecialisationId={activeSectionId} />
        <main className="flex-1 pt-24">
          {/* Page Hero Banner */}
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
                  Specialisations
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
                <span className="font-medium text-white">Specialisations</span>
              </motion.nav>
            </div>
          </motion.section>

          {specialisations.map((item, index) => {
            const SectionComponent = layoutMap[item.layout] || DefaultSpecialisationSection
            const sectionNumber = String(index + 1).padStart(2, '0')
            return (
              <div key={item.id}>
                {item.id === 'lung-cancer' && (
                  <section
                    id="appointment"
                    className="relative w-full overflow-hidden bg-cover bg-center py-16 md:py-20"
                    style={{ backgroundImage: "url('/demo/drsuresh/cta.png')" }}
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
                    <div className="section-inner relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                      <FadeUp className="max-w-[600px] text-left">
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
                      </FadeUp>
                      <FadeRight delay={0.15} className="shrink-0">
                        <Link
                          to="/contact#booking-form"
                          className="inline-flex items-center gap-2 rounded-[10px] bg-burgundy px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-ivory uppercase no-underline transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-[#610f2b] active:scale-95"
                        >
                          BOOK AN APPOINTMENT
                        </Link>
                      </FadeRight>
                    </div>
                  </section>
                )}
                <SectionComponent item={item} sectionNumber={sectionNumber} />
              </div>
            )
          })}
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default Specialisations
