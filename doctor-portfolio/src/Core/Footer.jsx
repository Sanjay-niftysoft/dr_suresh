import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Doctor', to: '/about-doctor' },
  { label: 'Services', to: '/services' },
  { label: 'Specialisations', to: '/specialisations' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Book Appointment', to: '/appointment' },
]

const treatmentLinks = [
  { label: 'Chemotherapy', href: '#services' },
  { label: 'Immunotherapy', href: '#services' },
  { label: 'Targeted Therapy', href: '#services' },
  { label: 'Hormonal Therapy', href: '#services' },
]

const MapPinIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const InstagramIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const LinkedInIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const linkClass =
  'inline-flex items-center gap-2 py-1 text-[14px] text-white transition-colors hover:text-[#e58aa8] hover:underline decoration-[#e58aa8] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e58aa8]'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full overflow-x-clip bg-black text-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row lg:items-center">
        <div className="hidden shrink-0 lg:block lg:w-[260px] xl:w-[320px]">
          <img
            src="/demo/drsuresh/footer.png"
            alt=""
            aria-hidden="true"
            className="h-auto w-full object-contain object-left select-none"
          />
        </div>
        <div className="min-w-0 flex-1 px-6 py-8 md:px-10 md:py-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1.1fr]">
          {/* 1. Doctor and practice */}
          <div className="order-1">
            <a
              href="#home"
              aria-label="Dr. Suresh Kumar Bondili home"
              className="inline-block rounded-lg bg-white px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e58aa8]"
            >
              <img
                src="/demo/drsuresh/logo.png"
                alt="Dr. Suresh Kumar Bondili - Oncologist"
                className="h-20 w-auto object-contain"
              />
            </a>
            <h3 className="mt-4 text-[17px] font-semibold text-white">
              Dr. Suresh Kumar Bondili
            </h3>
            <p className="mt-1 text-[14px] font-medium text-[#e58aa8]">
              Medical Oncologist in Chennai
            </p>
            <p className="mt-3 max-w-[36ch] text-[14px] leading-relaxed text-white/90">
              “Helping patients understand their diagnosis, explore treatment options and plan
              their next steps.”
            </p>
          </div>

          {/* 2. Quick links */}
          <div className="order-3 lg:order-2">
            <h3 className="text-[13px] font-bold tracking-[0.08em] text-white uppercase">
              Quick links
            </h3>
            <ul className="mt-4 space-y-1.5 list-none p-0">
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Treatment options */}
          <div className="order-4 lg:order-3">
            <h3 className="text-[13px] font-bold tracking-[0.08em] text-white uppercase">
              Treatment options
            </h3>
            <ul className="mt-4 space-y-1.5 list-none p-0">
              {treatmentLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Clinic and social links */}
          <div className="order-2 lg:order-4">
            <h3 className="text-[13px] font-bold tracking-[0.08em] text-white uppercase">
              Clinic &amp; social
            </h3>
            <p className="mt-4 text-[14px] font-medium text-white">
              Kauvery Hospital, Chennai
            </p>
            <a
              href="https://share.google/ZmMnxuBajbwoOfL3S"
              target="_blank"
              rel="noreferrer"
              className={`${linkClass} mt-1.5`}
            >
              <MapPinIcon />
              <span>View clinic location</span>
            </a>

            <div className="mt-5 flex flex-col items-start gap-1.5">
              <a
                href="https://www.instagram.com/suresh_oncologist/"
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                <InstagramIcon />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.linkedin.com/in/dr-suresh-kumar-b-82a88152/"
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-4 sm:flex-row sm:items-center">
          <p className="text-[13.5px] text-white">
            © {currentYear} Dr. Suresh Kumar Bondili. All rights reserved.{' '}
            <a
              href="https://www.responsivewebsitedesign.in/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#e58aa8] hover:decoration-[#e58aa8]"
            >
              Developed by Responsible Web Design
            </a>
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 py-1 text-[13.5px] font-medium text-white transition-colors hover:text-[#e58aa8] hover:underline decoration-[#e58aa8] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e58aa8]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
      </div>
    </footer>
  )
}

export default Footer
