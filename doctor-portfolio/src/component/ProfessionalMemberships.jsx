const appointmentUrl = 'https://drsureshoncologist.com/get-an-appointment/'

const memberships = [
  {
    title: 'ESMO',
    description: 'European Society of Medical Oncology. Member since January 2002.',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
  {
    title: 'ISO',
    description: 'Indian Society of Oncology.',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'ISMPO',
    description: 'Indian Society of Medical and Paediatric Oncology.',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z" />
      </svg>
    ),
  },
  {
    title: 'TNAMPOS',
    description: 'Tamil Nadu Medical and Paediatric Oncology Society.',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
        <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" />
        <circle cx="20" cy="10" r="2" />
      </svg>
    ),
  },
  {
    title: 'ASCO',
    description: 'American Society of Clinical Oncology.',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 18h8" />
        <path d="M3 22h18" />
        <path d="M14 22a7 7 0 1 0 0-14h-1" />
        <path d="M9 14h2" />
        <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
        <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
      </svg>
    ),
  },
  {
    title: 'TNMC',
    description: 'Tamil Nadu Medical Council.',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="18" height="14" x="3" y="4" rx="2" />
        <path d="M7 8h10" />
        <path d="M7 12h6" />
        <circle cx="16" cy="14" r="2" />
        <path d="M15 16v5l1-1 1 1v-5" />
      </svg>
    ),
  },
]

function ProfessionalMemberships() {
  return (
    <section aria-labelledby="memberships-heading" className="w-full bg-white py-[80px]">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-[50px] px-[5%] xl:grid-cols-[30%_1fr]">
        {/* Left Content */}
        <div className="text-left">
          <div className="mb-4 h-[3px] w-[60px] bg-[#851C40]" />
          <p className="text-[15px] font-semibold tracking-[2.5px] text-[#851C40] uppercase">
            MEDICAL ONCOLOGY
          </p>
          <h2
            id="memberships-heading"
            className="mt-3 text-[34px] leading-[1.15] font-normal tracking-tight md:text-[52px]"
          >
            <span className="block text-[#111111]">Professional</span>
            <span className="block text-[#851C40]">Memberships</span>
          </h2>
          <p className="mt-5 text-[16px] leading-[1.7] text-[#333333] md:text-[18px]">
            Dr. Suresh Kumar Bondili has been a consultant medical oncologist in Chennai since
            August 2021.
          </p>
          <a
            href={appointmentUrl}
            className="mt-7 inline-flex items-center gap-2.5 rounded-[10px] bg-[#851C40] px-6 py-4 text-sm font-semibold tracking-wide text-white no-underline transition-colors duration-300 hover:bg-[#6a1532]"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
            <span>BOOK AN APPOINTMENT</span>
          </a>
        </div>

        {/* Right 6 Membership Cards */}
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 md:gap-[24px] xl:grid-cols-3">
          {memberships.map((item) => (
            <article
              key={item.title}
              className="group flex min-h-[230px] flex-col rounded-[16px] border border-[#EEEEEE] bg-white p-[22px] text-left shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-all duration-[350ms] ease-in-out hover:-translate-y-[5px] hover:border-[#851C40] hover:bg-[#851C40] md:p-[28px]"
            >
              <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#FBEAF0] text-[#851C40] transition-colors duration-[350ms] ease-in-out group-hover:bg-white/15 group-hover:text-white">
                {item.icon}
              </div>
              <h3 className="mt-[18px] text-[23px] font-bold text-[#111111] transition-colors duration-[350ms] ease-in-out group-hover:text-white">
                {item.title}
              </h3>
              <p className="mt-[8px] text-[17px] leading-[1.5] font-normal text-[#444444] transition-colors duration-[350ms] ease-in-out group-hover:text-white">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProfessionalMemberships
