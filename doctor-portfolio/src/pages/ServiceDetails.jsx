import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from '../Core/Header.jsx'
import Footer from '../Core/Footer.jsx'
import TherapyTypesSection from '../component/TherapyTypesSection.jsx'
import ClinicalBenefitsSection from '../component/ClinicalBenefitsSection.jsx'
import TextHighlightSection from '../component/TextHighlightSection.jsx'
import PageTransition from '../components/animations/PageTransition.jsx'
import TextReveal from '../components/animations/TextReveal.jsx'
import ImageReveal from '../components/animations/ImageReveal.jsx'
import FadeUp from '../components/animations/FadeUp.jsx'
import FadeLeft from '../components/animations/FadeLeft.jsx'
import FadeRight from '../components/animations/FadeRight.jsx'
import AnimatedLine from '../components/animations/AnimatedLine.jsx'
import { EASE_PREMIUM } from '../utils/animationVariants.js'
import { services } from '../data/data.js'
import SEO from '../components/seo/SEO.jsx'
import { SITE_URL } from '../data/seoData.js'

const iconMap = {
  molecule: (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <circle cx="19" cy="5" r="2" />
      <circle cx="5" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <circle cx="19" cy="19" r="2" />
      <path d="m14.2 9.8 3.4-3.4" />
      <path d="m9.8 9.8-3.4-3.4" />
      <path d="m9.8 14.2-3.4 3.4" />
      <path d="m14.2 14.2 3.4 3.4" />
    </svg>
  ),
  antibody: (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21v-9" />
      <path d="M12 12 6 5" />
      <path d="M12 12 18 5" />
      <circle cx="5" cy="4" r="1.5" />
      <circle cx="19" cy="4" r="1.5" />
    </svg>
  ),
  dna: (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 15c6.667-6 13.333 0 20-6" />
      <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
      <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
      <path d="m17 6-2.5-2.5" />
      <path d="m14 8-1-1" />
      <path d="m7 18 2.5 2.5" />
      <path d="m3.5 14.5.5.5" />
      <path d="m20 9 .5.5" />
      <path d="m6.5 12.5 1 1" />
      <path d="m16.5 10.5 1 1" />
    </svg>
  ),
  syringe: (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m18 2 4 4" />
      <path d="m17 7 3-3" />
      <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
      <path d="m9 11 4 4" />
      <path d="m5 19-3 3" />
      <path d="m14 4 6 6" />
    </svg>
  ),
  shield: (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  heart: (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
}

function ServiceDetails() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  const [showFullIntro, setShowFullIntro] = useState(false)

  useEffect(() => {
    setShowFullIntro(false)
    window.scrollTo(0, 0)
    if (service?.seo) {
      document.title = service.seo.title
      const meta = document.querySelector('meta[name="description"]')
      if (meta) {
        meta.setAttribute('content', service.seo.description)
      }
    }
  }, [slug, service])

  if (!service) {
    return <Navigate to="/services/targeted-therapy" replace />
  }

  return (
    <PageTransition>
    <div className="flex min-h-screen flex-col bg-white text-[#000000]">
      <SEO
        title={service.seo?.title || `${service.name} | Dr. Suresh Kumar`}
        description={service.seo?.description || ''}
        path={`/services/${service.slug}`}
        image={`${SITE_URL}${service.image}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: service.name,
          description: service.seo?.description,
          url: `${SITE_URL}/services/${service.slug}`,
          about: {
            '@type': 'MedicalTherapy',
            name: service.name,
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
                {service.name}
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
              <Link
                to="/services/targeted-therapy"
                className="text-white/90 no-underline hover:text-white hover:underline"
              >
                Services
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-white">{service.name}</span>
            </motion.nav>
          </div>
        </motion.section>

        {/* Section 01 — Introduction */}
        <section id="introduction" className="w-full bg-white py-10 md:py-[60px]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-10 px-5 sm:px-[5%] lg:grid-cols-[50fr_50fr]">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -16, letterSpacing: '0.24em' }}
                animate={{ opacity: 1, x: 0, letterSpacing: '0.14em' }}
                transition={{ duration: 0.5, ease: EASE_PREMIUM }}
                className="text-[14px] font-bold tracking-[0.14em] text-[#851C40] uppercase"
              >
                SPECIALISED ONCOLOGY CARE
              </motion.p>
              <h2 className="mt-3 text-[38px] leading-[1.08] font-normal tracking-tight text-[#000000] md:text-[54px] lg:text-[64px]">
                <TextReveal immediate delay={0.1} duration={0.75} className="-ml-[0.04em]">
                  {service.title}
                </TextReveal>
                <TextReveal immediate delay={0.22} duration={0.75} className="text-[#851C40]">
                  {service.highlightedTitle}
                </TextReveal>
              </h2>

              <FadeLeft delay={0.25} duration={0.6} x={-20}>
                <h3 className="mt-4 text-[20px] font-medium text-[#111111] md:text-[24px]">
                  Introduction
                </h3>
              </FadeLeft>

              <AnimatedLine immediate delay={0.3} duration={0.6} className="my-5 h-[2px] w-20 bg-[#BD718C]" />

              <FadeUp delay={0.35} duration={0.7} y={20} className="space-y-5 text-[17px] leading-relaxed text-[#111111] md:text-[20px]">
                {showFullIntro ? (
                  <>
                    {service.introduction.map((para, idx) => (
                      <p key={idx} className="m-0">
                        {para}
                      </p>
                    ))}
                    {service.introduction.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setShowFullIntro(false)}
                        className="mt-2 inline-block cursor-pointer border-0 bg-transparent p-0 text-[16px] font-bold text-[#000000] underline underline-offset-4 transition hover:text-[#851C40]"
                      >
                        Read Less
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    {service.introduction[0] && (
                      <p className="m-0">{service.introduction[0]}</p>
                    )}
                    {service.introduction[1] && (
                      <p className="m-0">
                        {service.introduction[1].split('. ')[0]}
                        {service.introduction[1].includes('. ') ? '.' : ''}
                      </p>
                    )}
                    {service.introduction.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setShowFullIntro(true)}
                        className="mt-2 inline-block cursor-pointer border-0 bg-transparent p-0 text-[16px] font-bold text-[#000000] underline underline-offset-4 transition hover:text-[#851C40]"
                      >
                        Read More
                      </button>
                    )}
                  </>
                )}
              </FadeUp>
            </div>

            <div className="flex h-full w-full items-center justify-center">
              <ImageReveal
                src={service.image}
                alt={service.imageAlt}
                immediate
                delay={0.2}
                duration={1}
                containerClassName="h-full w-full"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </section>

        {/* Dynamic Sections */}
        {service.sections?.map((section) => {
          if (section.layout === 'icon-list') {
            return (
              <TherapyTypesSection
                key={section.id}
                section={section}
                serviceSlug={service.slug}
                fallbackImage={service.image}
                fallbackAlt={service.imageAlt}
              />
            )
          }

          if (section.layout === 'text') {
            return <TextHighlightSection key={section.id} section={section} />
          }

          if (section.layout === 'bullet-list') {
            return (
              <section key={section.id} className="w-full bg-white py-10 md:py-14">
                <div className="mx-auto max-w-[1440px] px-5 sm:px-[5%]">
                  <div className="mb-8 md:mb-10">
                    <FadeLeft duration={0.6}>
                      <p className="text-[14px] font-bold tracking-[0.14em] text-[#851C40] uppercase">
                        CLINICAL APPLICATIONS
                      </p>
                      <h2 className="mt-2 text-[32px] leading-[1.12] font-normal tracking-tight text-[#000000] md:text-[44px]">
                        {section.heading}
                      </h2>
                    </FadeLeft>
                    <AnimatedLine delay={0.15} duration={0.6} className="mt-4 h-[2px] w-20 bg-[#BD718C]" />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {section.items.map((item, idx) => (
                      <FadeUp
                        key={item.title}
                        delay={idx * 0.1}
                        duration={0.65}
                        y={30}
                        className="group rounded-xl border border-[#f0e4e8] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-[5px] hover:border-[#BD718C] hover:shadow-[0_12px_28px_rgba(133,28,64,0.1)]"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FDF0F3] text-[#851C40] transition-all duration-300 group-hover:scale-[1.08] group-hover:bg-[#851C40] group-hover:text-white">
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                        </div>

                        <h3 className="mt-4 text-[19px] leading-[1.3] font-bold text-[#000000]">
                          {item.title}
                        </h3>
                        <p className="mt-2 mb-0 text-[15px] leading-relaxed text-[#444444]">
                          {item.description}
                        </p>
                      </FadeUp>
                    ))}
                  </div>
                </div>
              </section>
            )
          }

          if (section.layout === 'benefits') {
            return <ClinicalBenefitsSection key={section.id} section={section} />
          }

          return null
        })}

        {/* Appointment CTA */}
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
                to={service.cta.link}
                className="inline-flex items-center gap-2 rounded-[10px] bg-burgundy px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-ivory uppercase no-underline transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-[#610f2b] active:scale-95"
              >
                BOOK AN APPOINTMENT
              </Link>
            </FadeRight>
          </div>
        </section>

        {/* Conclusion Section */}
        <section className="w-full border-t border-[#E7B9C7] bg-white py-12 md:py-[50px]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-5 sm:px-[5%] md:grid-cols-[25%_auto_1fr] md:gap-0">
            <FadeLeft duration={0.7}>
              <h2 className="text-[32px] leading-[1.15] font-normal tracking-tight text-[#000000] md:text-[42px]">
                Conclusion
              </h2>
            </FadeLeft>
            <AnimatedLine
              direction="vertical"
              duration={0.7}
              className="hidden h-full min-h-[60px] w-[2px] bg-[#851C40] md:block"
            />
            <FadeRight duration={0.7} delay={0.1}>
              <p className="m-0 border-t-2 border-[#851C40] pt-4 text-[17px] leading-relaxed text-[#111111] md:border-t-0 md:pt-0 md:pl-10 md:text-[19px]">
                {service.conclusion}
              </p>
            </FadeRight>
          </div>
        </section>
      </main>

      <Footer />
    </div>
    </PageTransition>
  )
}

export default ServiceDetails
