import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from '../Core/Header.jsx'
import Footer from '../Core/Footer.jsx'
import GallerySection from '../component/GallerySection.jsx'
import TextReveal from '../components/animations/TextReveal.jsx'
import FadeUp from '../components/animations/FadeUp.jsx'
import FadeRight from '../components/animations/FadeRight.jsx'
import { EASE_PREMIUM } from '../utils/animationVariants.js'
import SEO from '../components/seo/SEO.jsx'
import { seoData } from '../data/seoData.js'

const appointmentUrl = 'https://drsureshoncologist.com/get-an-appointment/'

function Gallery() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SEO
        title={seoData.gallery.title}
        description={seoData.gallery.description}
        path={seoData.gallery.path}
      />
      <Header />
      <main className="pt-6 md:pt-8">
        {/* Top Hero Banner */}
        <motion.section
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: 'inset(0 0% 0 0)' }}
          transition={{ duration: 0.9, ease: EASE_PREMIUM }}
          className="relative flex min-h-[260px] w-full items-center justify-center bg-cover bg-center pt-24 pb-14 text-white md:min-h-[300px] md:pt-28 md:pb-16"
          style={{ backgroundImage: "url('/demo/drsuresh/hero.png')" }}
        >
          <div className="section-inner relative z-10 text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              <TextReveal immediate delay={0.15} duration={0.75}>
                Gallery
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
              <span className="font-medium text-white">Gallery</span>
            </motion.nav>
          </div>
        </motion.section>

        {/* Masonry Photo Gallery */}
        <GallerySection />

        {/* CTA Section */}
        <section
          className="relative w-full bg-cover bg-center py-16 md:py-24"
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
              <a
                href={appointmentUrl}
                className="inline-flex items-center gap-2 rounded-[10px] bg-burgundy px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-ivory uppercase no-underline transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-[#610f2b] active:scale-95"
              >
                BOOK AN APPOINTMENT
              </a>
            </FadeRight>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Gallery
