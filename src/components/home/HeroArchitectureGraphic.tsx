import { motion } from 'framer-motion'
import heroStudioVisual from '../../assets/hero-studio-visual.jpg'

/**
 * Bespoke 3D studio workstation visual for the RAADAIL hero section.
 */
export function HeroArchitectureGraphic() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_center,rgba(8,223,156,0.28),rgba(193,246,237,0.14)_52%,transparent_76%)] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-3xl border border-[#17382B] bg-[#0B2119] p-1.5 shadow-[0_28px_72px_-20px_rgba(8,223,156,0.28)] ring-1 ring-[#C1F6ED]/15">
        <img
          src={heroStudioVisual}
          alt="RAADAIL IT services and business solutions platform workstation visual"
          width={1152}
          height={864}
          className="aspect-[4/3] w-full rounded-[1.25rem] object-cover"
          loading="eager"
          decoding="async"
        />
      </div>
    </motion.div>
  )
}
