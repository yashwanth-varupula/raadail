import type { PreviewVisualVariant } from '../../types/work'

interface ConceptPreviewArtworkProps {
  variant: PreviewVisualVariant
  title: string
}

/**
 * Clean schematic SVG UI preview illustrating each concept demonstration's layout structure.
 */
export function ConceptPreviewArtwork({
  variant,
  title,
}: ConceptPreviewArtworkProps) {
  return (
    <div
      role="img"
      aria-label={`Schematic concept preview for ${title}`}
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#0D525B] bg-gradient-to-br from-[#01262B] via-[#02353C] to-[#054A54] p-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(63,208,201,0.22),transparent_55%)]"
      />

      {variant === 'dispatch' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="8" y="8" width="304" height="164" rx="10" fill="#01262B" stroke="#0D525B" />
          <rect x="20" y="20" width="60" height="140" rx="6" fill="#03434C" />
          <rect x="30" y="34" width="40" height="8" rx="4" fill="#3FD0C9" />
          <rect x="30" y="52" width="32" height="6" rx="3" fill="#C1F6ED" fillOpacity="0.45" />
          <rect x="30" y="66" width="36" height="6" rx="3" fill="#C1F6ED" fillOpacity="0.45" />
          <rect x="92" y="20" width="208" height="36" rx="6" fill="#03434C" />
          <rect x="104" y="34" width="84" height="8" rx="4" fill="#C1F6ED" />
          <rect x="242" y="30" width="46" height="16" rx="8" fill="#2EAF7D" />
          <rect x="92" y="66" width="98" height="94" rx="6" fill="#03434C" />
          <rect x="104" y="78" width="74" height="10" rx="4" fill="#3FD0C9" fillOpacity="0.75" />
          <rect x="104" y="98" width="60" height="8" rx="4" fill="#C1F6ED" fillOpacity="0.4" />
          <rect x="104" y="114" width="68" height="8" rx="4" fill="#C1F6ED" fillOpacity="0.4" />
          <rect x="202" y="66" width="98" height="94" rx="6" fill="#03434C" />
          <path d="M218 134L242 106L262 118L286 88" stroke="#3FD0C9" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="286" cy="88" r="4" fill="#C1F6ED" />
        </svg>
      ) : null}

      {variant === 'mobile' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="110" y="10" width="100" height="160" rx="16" fill="#01262B" stroke="#3FD0C9" strokeOpacity="0.6" />
          <rect x="144" y="18" width="32" height="4" rx="2" fill="#C1F6ED" fillOpacity="0.5" />
          <rect x="122" y="34" width="76" height="34" rx="8" fill="#03434C" />
          <circle cx="136" cy="51" r="7" fill="#3FD0C9" />
          <rect x="150" y="46" width="38" height="5" rx="2.5" fill="#C1F6ED" />
          <rect x="150" y="55" width="26" height="4" rx="2" fill="#C1F6ED" fillOpacity="0.45" />
          <rect x="122" y="78" width="76" height="24" rx="6" fill="#03434C" />
          <rect x="122" y="108" width="76" height="24" rx="6" fill="#03434C" />
          <rect x="132" y="142" width="56" height="16" rx="8" fill="#2EAF7D" />
          <circle cx="54" cy="90" r="24" fill="#03434C" stroke="#2EAF7D" strokeDasharray="4 4" />
          <circle cx="266" cy="90" r="24" fill="#03434C" stroke="#3FD0C9" strokeDasharray="4 4" />
          <path d="M78 90H110M210 90H242" stroke="#3FD0C9" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="3 4" />
        </svg>
      ) : null}

      {variant === 'ai-triage' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="20" y="24" width="74" height="132" rx="10" fill="#01262B" stroke="#0D525B" />
          <rect x="32" y="42" width="50" height="8" rx="4" fill="#C1F6ED" fillOpacity="0.7" />
          <rect x="32" y="58" width="42" height="6" rx="3" fill="#C1F6ED" fillOpacity="0.35" />
          <rect x="32" y="72" width="46" height="6" rx="3" fill="#C1F6ED" fillOpacity="0.35" />
          <circle cx="160" cy="90" r="30" fill="#03434C" stroke="#3FD0C9" strokeWidth="2" />
          <circle cx="160" cy="90" r="12" fill="#3FD0C9" />
          <rect x="226" y="24" width="74" height="58" rx="10" fill="#03434C" stroke="#2EAF7D" strokeOpacity="0.85" />
          <rect x="238" y="40" width="46" height="7" rx="3.5" fill="#C1F6ED" />
          <rect x="238" y="56" width="34" height="6" rx="3" fill="#3FD0C9" />
          <rect x="226" y="98" width="74" height="58" rx="10" fill="#03434C" stroke="#3FD0C9" strokeOpacity="0.55" />
          <rect x="238" y="114" width="50" height="7" rx="3.5" fill="#C1F6ED" />
          <rect x="238" y="130" width="38" height="6" rx="3" fill="#2EAF7D" />
          <path d="M94 90H130M190 90L226 53M190 90L226 127" stroke="#3FD0C9" strokeWidth="1.75" strokeDasharray="4 4" />
        </svg>
      ) : null}

      {variant === 'portal' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="16" y="14" width="288" height="152" rx="10" fill="#01262B" stroke="#0D525B" />
          <rect x="16" y="14" width="288" height="28" rx="10" fill="#03434C" />
          <circle cx="34" cy="28" r="5" fill="#3FD0C9" />
          <rect x="48" y="25" width="54" height="6" rx="3" fill="#C1F6ED" />
          <rect x="30" y="56" width="124" height="94" rx="8" fill="#03434C" />
          <rect x="42" y="70" width="72" height="8" rx="4" fill="#3FD0C9" />
          <rect x="42" y="88" width="98" height="14" rx="4" fill="#01262B" />
          <rect x="42" y="110" width="98" height="14" rx="4" fill="#01262B" />
          <rect x="166" y="56" width="124" height="42" rx="8" fill="#03434C" />
          <rect x="178" y="72" width="64" height="8" rx="4" fill="#C1F6ED" />
          <rect x="166" y="108" width="124" height="42" rx="8" fill="#03434C" />
          <rect x="178" y="124" width="52" height="8" rx="4" fill="#2EAF7D" />
        </svg>
      ) : null}

      {variant === 'ecommerce' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="14" y="12" width="292" height="156" rx="10" fill="#01262B" stroke="#0D525B" />
          <rect x="28" y="24" width="264" height="24" rx="6" fill="#03434C" />
          <rect x="40" y="33" width="64" height="6" rx="3" fill="#C1F6ED" />
          <rect x="240" y="30" width="40" height="12" rx="6" fill="#2EAF7D" />
          <rect x="28" y="60" width="80" height="94" rx="8" fill="#03434C" />
          <rect x="38" y="70" width="60" height="44" rx="5" fill="#3FD0C9" fillOpacity="0.25" />
          <rect x="38" y="124" width="44" height="6" rx="3" fill="#C1F6ED" />
          <rect x="38" y="136" width="28" height="6" rx="3" fill="#3FD0C9" />
          <rect x="120" y="60" width="80" height="94" rx="8" fill="#03434C" />
          <rect x="130" y="70" width="60" height="44" rx="5" fill="#2EAF7D" fillOpacity="0.22" />
          <rect x="130" y="124" width="44" height="6" rx="3" fill="#C1F6ED" />
          <rect x="130" y="136" width="28" height="6" rx="3" fill="#3FD0C9" />
          <rect x="212" y="60" width="80" height="94" rx="8" fill="#03434C" />
          <rect x="222" y="70" width="60" height="44" rx="5" fill="#C1F6ED" fillOpacity="0.22" />
          <rect x="222" y="124" width="44" height="6" rx="3" fill="#C1F6ED" />
          <rect x="222" y="136" width="28" height="6" rx="3" fill="#2EAF7D" />
        </svg>
      ) : null}

      {variant === 'automation' ? (
        <svg viewBox="0 0 320 180" fill="none" className="relative h-full w-full">
          <rect x="22" y="64" width="68" height="52" rx="10" fill="#03434C" stroke="#3FD0C9" strokeOpacity="0.6" />
          <rect x="34" y="82" width="44" height="6" rx="3" fill="#C1F6ED" />
          <rect x="34" y="94" width="30" height="5" rx="2.5" fill="#3FD0C9" />
          <rect x="126" y="34" width="68" height="46" rx="10" fill="#03434C" stroke="#2EAF7D" strokeOpacity="0.85" />
          <rect x="138" y="54" width="44" height="6" rx="3" fill="#C1F6ED" />
          <rect x="126" y="100" width="68" height="46" rx="10" fill="#03434C" stroke="#3FD0C9" strokeOpacity="0.55" />
          <rect x="138" y="120" width="44" height="6" rx="3" fill="#C1F6ED" />
          <rect x="230" y="64" width="68" height="52" rx="10" fill="#03434C" stroke="#3FD0C9" />
          <circle cx="264" cy="90" r="11" fill="#2EAF7D" fillOpacity="0.3" />
          <path d="M259 90L263 94L270 86" stroke="#C1F6ED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M90 90L126 57M90 90L126 123M194 57L230 90M194 123L230 90" stroke="#3FD0C9" strokeWidth="1.75" strokeDasharray="4 4" />
        </svg>
      ) : null}
    </div>
  )
}
