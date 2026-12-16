import { LegalDocumentLayout } from '../components/legal/LegalDocumentLayout'
import { PageShell } from '../components/layout/PageShell'
import { TERMS_AND_CONDITIONS_CONTENT } from '../data/legal'
import { usePageMetadata } from '../hooks/usePageMetadata'

/**
 * Dedicated Terms & Conditions page outlining website usage, service framing, enquiry process, and IP rules.
 */
export function TermsPage() {
  usePageMetadata(
    'Terms & Conditions | RAADAIL – IT Services & Business Solutions',
    'Review the Terms & Conditions governing the RAADAIL website, informational guides, concept demonstrations, enquiry process, and intellectual property.',
  )

  return (
    <PageShell>
      <LegalDocumentLayout
        content={TERMS_AND_CONDITIONS_CONTENT}
        crossLink={{ label: 'Privacy Policy', to: '/privacy-policy' }}
      />
    </PageShell>
  )
}
