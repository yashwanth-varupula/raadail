import type { ResourceArtworkVariant } from '../../types/resources'

interface ResourcePreviewArtworkProps {
  variant: ResourceArtworkVariant
  title: string
  className?: string
}

/**
 * Clean editorial SVG artwork tailored to each RAADAIL technical guide topic.
 */
export function ResourcePreviewArtwork({
  variant,
  title,
  className = 'aspect-[16/9]',
}: ResourcePreviewArtworkProps) {
  return (
    <div
      role="img"
      aria-label={`Editorial illustration for ${title}`}
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#01262B] via-[#02353C] to-[#054A54] p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(63,208,201,0.22),transparent_58%)]"
      />

      {variant === 'transformation' ? (
        <svg viewBox="0 0 360 200" fill="none" className="relative h-full w-full">
          <rect x="16" y="28" width="102" height="144" rx="12" fill="#01262B" stroke="#0D525B" />
          <rect x="30" y="48" width="74" height="10" rx="5" fill="#C1F6ED" fillOpacity="0.45" />
          <rect x="30" y="70" width="56" height="8" rx="4" fill="#C1F6ED" fillOpacity="0.25" />
          <rect x="30" y="88" width="66" height="8" rx="4" fill="#C1F6ED" fillOpacity="0.25" />
          <rect x="30" y="128" width="74" height="24" rx="8" fill="#03434C" stroke="#3FD0C9" strokeOpacity="0.55" />
          <path d="M126 100H168" stroke="#3FD0C9" strokeWidth="2.5" strokeDasharray="4 4" />
          <circle cx="176" cy="100" r="8" fill="#3FD0C9" />
          <rect x="192" y="20" width="152" height="160" rx="14" fill="#03434C" stroke="#3FD0C9" strokeOpacity="0.65" />
          <rect x="210" y="40" width="116" height="44" rx="8" fill="#01262B" />
          <path d="M224 68L250 54L276 62L308 46" stroke="#3FD0C9" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="210" y="96" width="54" height="64" rx="8" fill="#01262B" />
          <circle cx="237" cy="128" r="14" fill="#2EAF7D" fillOpacity="0.25" stroke="#2EAF7D" />
          <rect x="272" y="96" width="54" height="64" rx="8" fill="#01262B" />
          <rect x="284" y="114" width="30" height="8" rx="4" fill="#C1F6ED" />
          <rect x="284" y="130" width="22" height="8" rx="4" fill="#3FD0C9" />
        </svg>
      ) : null}

      {variant === 'web-arch' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="24" y="20" width="272" height="36" rx="8" fill="#03434C" stroke="#3FD0C9" strokeOpacity="0.55" />
          <rect x="40" y="34" width="90" height="8" rx="4" fill="#C1F6ED" />
          <rect x="24" y="72" width="128" height="88" rx="10" fill="#01262B" stroke="#0D525B" />
          <rect x="40" y="88" width="96" height="12" rx="4" fill="#3FD0C9" fillOpacity="0.7" />
          <rect x="40" y="110" width="76" height="8" rx="4" fill="#C1F6ED" fillOpacity="0.4" />
          <rect x="40" y="128" width="84" height="8" rx="4" fill="#C1F6ED" fillOpacity="0.4" />
          <rect x="168" y="72" width="128" height="88" rx="10" fill="#03434C" stroke="#2EAF7D" strokeOpacity="0.85" />
          <circle cx="232" cy="116" r="24" fill="#01262B" stroke="#3FD0C9" strokeWidth="2" />
          <circle cx="232" cy="116" r="9" fill="#3FD0C9" />
        </svg>
      ) : null}

      {variant === 'mobile-choice' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="64" y="22" width="82" height="136" rx="14" fill="#01262B" stroke="#3FD0C9" strokeOpacity="0.65" />
          <rect x="78" y="42" width="54" height="22" rx="6" fill="#03434C" />
          <rect x="78" y="74" width="54" height="22" rx="6" fill="#03434C" />
          <rect x="86" y="114" width="38" height="14" rx="7" fill="#2EAF7D" />
          <rect x="174" y="22" width="82" height="136" rx="14" fill="#03434C" stroke="#3FD0C9" strokeOpacity="0.45" />
          <rect x="188" y="42" width="54" height="22" rx="6" fill="#01262B" />
          <rect x="188" y="74" width="54" height="22" rx="6" fill="#01262B" />
          <rect x="196" y="114" width="38" height="14" rx="7" fill="#3FD0C9" />
          <path d="M146 90H174" stroke="#C1F6ED" strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      ) : null}

      {variant === 'ai-ops' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <circle cx="160" cy="90" r="34" fill="#03434C" stroke="#3FD0C9" strokeWidth="2" />
          <circle cx="160" cy="90" r="14" fill="#3FD0C9" />
          <rect x="24" y="34" width="76" height="44" rx="8" fill="#01262B" stroke="#0D525B" />
          <rect x="24" y="102" width="76" height="44" rx="8" fill="#01262B" stroke="#0D525B" />
          <rect x="220" y="34" width="76" height="44" rx="8" fill="#03434C" stroke="#2EAF7D" />
          <rect x="220" y="102" width="76" height="44" rx="8" fill="#03434C" stroke="#3FD0C9" />
          <path d="M100 56L128 80M100 124L128 100M192 80L220 56M192 100L220 124" stroke="#3FD0C9" strokeWidth="1.75" strokeDasharray="4 4" />
        </svg>
      ) : null}

      {variant === 'automation' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="24" y="64" width="66" height="52" rx="10" fill="#01262B" stroke="#3FD0C9" strokeOpacity="0.6" />
          <rect x="127" y="32" width="66" height="46" rx="10" fill="#03434C" stroke="#2EAF7D" />
          <rect x="127" y="102" width="66" height="46" rx="10" fill="#03434C" stroke="#3FD0C9" />
          <rect x="230" y="64" width="66" height="52" rx="10" fill="#03434C" stroke="#3FD0C9" />
          <path d="M255 90L261 96L271 84" stroke="#C1F6ED" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M90 90L127 55M90 90L127 125M193 55L230 90M193 125L230 90" stroke="#3FD0C9" strokeWidth="1.75" strokeDasharray="4 4" />
        </svg>
      ) : null}

      {variant === 'cloud' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <path d="M98 112H224C240 112 252 100 252 84C252 70 242 58 228 56C222 36 204 22 182 22C156 22 135 42 134 68C114 68 98 84 98 104V112Z" fill="#03434C" stroke="#3FD0C9" strokeWidth="2" />
          <rect x="52" y="132" width="64" height="26" rx="6" fill="#01262B" stroke="#2EAF7D" />
          <rect x="128" y="132" width="64" height="26" rx="6" fill="#01262B" stroke="#3FD0C9" />
          <rect x="204" y="132" width="64" height="26" rx="6" fill="#01262B" stroke="#2EAF7D" />
          <path d="M84 132V112M160 132V112M236 132V112" stroke="#C1F6ED" strokeOpacity="0.6" strokeDasharray="3 3" />
        </svg>
      ) : null}

      {variant === 'digital-presence' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="28" y="22" width="264" height="136" rx="12" fill="#01262B" stroke="#0D525B" />
          <rect x="44" y="38" width="232" height="20" rx="5" fill="#03434C" />
          <rect x="44" y="72" width="124" height="70" rx="8" fill="#03434C" />
          <rect x="56" y="88" width="84" height="8" rx="4" fill="#3FD0C9" />
          <rect x="56" y="106" width="64" height="6" rx="3" fill="#C1F6ED" fillOpacity="0.5" />
          <rect x="56" y="120" width="44" height="12" rx="6" fill="#2EAF7D" />
          <rect x="180" y="72" width="96" height="70" rx="8" fill="#03434C" stroke="#3FD0C9" strokeOpacity="0.45" />
          <circle cx="228" cy="107" r="18" stroke="#3FD0C9" strokeDasharray="4 4" />
          <circle cx="228" cy="107" r="7" fill="#C1F6ED" />
        </svg>
      ) : null}

      {variant === 'sdlc' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <circle cx="160" cy="90" r="56" stroke="#3FD0C9" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="160" cy="34" r="12" fill="#3FD0C9" />
          <circle cx="212" cy="64" r="12" fill="#2EAF7D" />
          <circle cx="212" cy="116" r="12" fill="#C1F6ED" />
          <circle cx="160" cy="146" r="12" fill="#3FD0C9" />
          <circle cx="108" cy="116" r="12" fill="#2EAF7D" />
          <circle cx="108" cy="64" r="12" fill="#C1F6ED" />
          <circle cx="160" cy="90" r="18" fill="#03434C" stroke="#3FD0C9" />
        </svg>
      ) : null}

      {variant === 'security-scale' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <path d="M160 24L224 48V92C224 128 196 154 160 166C124 154 96 128 96 92V48L160 24Z" fill="#03434C" stroke="#3FD0C9" strokeWidth="2" />
          <path d="M144 92L155 103L178 78" stroke="#C1F6ED" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="54" cy="90" r="16" fill="#01262B" stroke="#3FD0C9" />
          <circle cx="266" cy="90" r="16" fill="#01262B" stroke="#3FD0C9" />
          <path d="M70 90H96M224 90H250" stroke="#3FD0C9" strokeOpacity="0.6" strokeDasharray="3 3" />
        </svg>
      ) : null}
    </div>
  )
}
