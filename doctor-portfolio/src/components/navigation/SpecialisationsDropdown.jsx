import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { specialisations } from '../../data/data.js'

export function DesktopSpecialisationsDropdown({
  isOpen,
  onOpen,
  onClose,
  onToggle,
  activeSpecialisationId,
}) {
  const { pathname } = useLocation()
  const isSpecialisationsPage = pathname === '/specialisations'

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <div className="inline-flex items-center gap-1">
        <Link
          className="group relative inline-flex items-center py-1 text-black no-underline transition-opacity hover:opacity-75"
          to="/specialisations"
          onClick={onClose}
        >
          <span>Specialisations</span>
          <span
            className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#8B0035] transition-transform duration-300 ease-out ${
              isSpecialisationsPage ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
            }`}
          />
        </Link>

        <button
          type="button"
          aria-label="Toggle Specialisations submenu"
          aria-expanded={isOpen}
          onClick={onToggle}
          onFocus={onOpen}
          className="inline-flex cursor-pointer items-center justify-center p-1 text-black transition-transform duration-250 focus-visible:outline-2 focus-visible:outline-[#8B0035]"
        >
          <span
            aria-hidden="true"
            className={`inline-block text-[10px] transition-transform duration-250 ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
          >
            ▾
          </span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 z-50 min-w-[300px] pt-2"
          >
            <div className="rounded-[12px] border border-black/10 bg-white p-2 shadow-[0_14px_34px_rgba(0,0,0,0.12)]">
              {specialisations.map((spec) => {
                const isActive = isSpecialisationsPage && activeSpecialisationId === spec.id
                return (
                  <Link
                    key={spec.id}
                    to={`/specialisations#${spec.id}`}
                    onClick={onClose}
                    className={`block w-full rounded-[8px] px-[18px] py-[13px] text-[15px] font-medium no-underline transition-all duration-250 hover:translate-x-1 hover:bg-[#FCEEF2] hover:text-[#8B0035] ${
                      isActive
                        ? 'bg-[#FCEEF2] text-[#8B0035]'
                        : 'text-[#222222]'
                    }`}
                  >
                    {spec.title}
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function MobileSpecialisationsDropdown({
  isOpen,
  onToggle,
  onSelect,
  activeSpecialisationId,
}) {
  const { pathname } = useLocation()
  const isSpecialisationsPage = pathname === '/specialisations'

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <Link
          to="/specialisations"
          onClick={onSelect}
          className="min-h-[44px] flex-1 py-2"
        >
          Specialisations
        </Link>
        <button
          type="button"
          aria-label="Toggle Specialisations submenu"
          aria-expanded={isOpen}
          onClick={onToggle}
          className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center text-[#8B0035]"
        >
          <span
            aria-hidden="true"
            className={`inline-block text-xs transition-transform duration-250 ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
          >
            ▾
          </span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-1 border-l-2 border-[#8B0035]/25 pl-4 pb-2">
              {specialisations.map((spec) => {
                const isActive = isSpecialisationsPage && activeSpecialisationId === spec.id
                return (
                  <Link
                    key={spec.id}
                    to={`/specialisations#${spec.id}`}
                    onClick={onSelect}
                    className={`flex min-h-[44px] items-center rounded-md px-3 text-[15px] font-medium no-underline transition-colors ${
                      isActive ? 'bg-[#FCEEF2] text-[#8B0035]' : 'text-[#222222]'
                    }`}
                  >
                    {spec.title}
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
