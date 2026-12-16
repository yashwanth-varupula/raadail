import { ContactFaqSection } from '../components/contact/ContactFaqSection'
import { ContactHero } from '../components/contact/ContactHero'
import { ContactInfoCards } from '../components/contact/ContactInfoCards'
import { ProjectEnquiryForm } from '../components/contact/ProjectEnquiryForm'
import { WhatHappensNextSection } from '../components/contact/WhatHappensNextSection'
import { PageShell } from '../components/layout/PageShell'
import { CtaBand } from '../components/sections/CtaBand'
import { COMPANY_INFO } from '../data/site'
import { usePageMetadata } from '../hooks/usePageMetadata'

const CONTACT_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact RAADAIL – IT Services & Business Solutions',
  description:
    'Contact RAADAIL – IT Services & Business Solutions in Visakhapatnam, Andhra Pradesh, India for software, web, mobile, cloud computing, DevOps, AI automation, design, and IT consulting enquiries.',
  mainEntity: {
    '@type': 'Organization',
    name: COMPANY_INFO.fullName,
    slogan: 'Transforming Ideas Into Impact.',
    email: COMPANY_INFO.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Visakhapatnam',
      addressRegion: 'Andhra Pradesh',
      addressCountry: 'IN',
    },
  },
} as const

/**
 * Dedicated Contact Us page featuring verified contact info, validated enquiry form,
 * transparent demo submission handling, follow-up steps, and FAQs.
 */
export function ContactPage() {
  usePageMetadata(
    'Contact Us | RAADAIL – IT Services & Business Solutions',
    'Have an idea, operational challenge, or IT project in mind? Connect with RAADAIL – IT Services & Business Solutions in Visakhapatnam, Andhra Pradesh, India.',
    {
      ogType: 'website',
      structuredData: CONTACT_SCHEMA,
    },
  )

  return (
    <PageShell>
      <ContactHero />
      <ContactInfoCards />
      <ProjectEnquiryForm />
      <WhatHappensNextSection />
      <ContactFaqSection />
      <CtaBand
        headline="Explore How We Deliver Business Technology Solutions"
        description="Transforming Ideas Into Impact—review our approved IT services or concept demonstrations before our discovery conversation."
        ctaLabel="Explore Services"
        ctaTo="/services"
      />
    </PageShell>
  )
}
