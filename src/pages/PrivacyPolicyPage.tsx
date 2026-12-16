import { LegalDocumentLayout } from '../components/legal/LegalDocumentLayout'
import { PageShell } from '../components/layout/PageShell'
import { PRIVACY_POLICY_CONTENT } from '../data/legal'
import { usePageMetadata } from '../hooks/usePageMetadata'

/**
 * Dedicated Privacy Policy page explaining RAADAIL data handling, third-party processors, retention, and user rights.
 */
export function PrivacyPolicyPage() {
  usePageMetadata(
    'Privacy Policy | RAADAIL – IT Services & Business Solutions',
    'Read how RAADAIL – IT Services & Business Solutions collects, protects, stores, and manages project enquiry and newsletter data via MongoDB Atlas and Brevo.',
  )

  return (
    <PageShell>
      <LegalDocumentLayout
        content={PRIVACY_POLICY_CONTENT}
        crossLink={{ label: 'Terms & Conditions', to: '/terms' }}
      />
    </PageShell>
  )
}
