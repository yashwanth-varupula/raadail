export interface LegalSection {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
  notice?: string
}

export interface LegalPageContent {
  eyebrow: string
  title: string
  subtitle: string
  statusBadge: string
  reviewNotice: string
  contactPrompt: string
  sections: LegalSection[]
}

export const PRIVACY_POLICY_CONTENT: LegalPageContent = {
  eyebrow: 'Legal Information • Privacy Policy',
  title: 'Privacy Policy',
  subtitle:
    'How RAADAIL – IT Services & Business Solutions collects, uses, stores, and protects information submitted through this website.',
  statusBadge: 'Drafted for Publication • Pending Final Owner Review',
  reviewNotice:
    'Development Note: Specific statutory entity details, designated grievance officer contact details (if applicable under Indian IT/DPDP rules), and final retention periods require confirmation by the RAADAIL company owner before final commercial launch.',
  contactPrompt:
    'Questions about this Privacy Policy, your stored contact information, or data deletion requests may be sent directly to contact@raadail.com.',
  sections: [
    {
      id: 'enquiry-information',
      heading: '1. Information Collected Through Project Enquiry Forms',
      paragraphs: [
        'When you submit a project enquiry or consultation request on our Contact Us page, we collect the details you voluntarily provide so our team can understand your requirements and respond accurately.',
      ],
      bullets: [
        'Required contact details: Full Name, Email Address, and Phone Number',
        'Project context: Service Interested In and Project Description',
        'Optional details: Company Name, Estimated Budget range, and Preferred Contact Method',
        'Basic security and anti-abuse metadata processed transiently by our API (such as IP-based rate limiting and automated spam-filter checks)',
      ],
    },
    {
      id: 'newsletter-collection',
      heading: '2. Newsletter Email Collection',
      paragraphs: [
        'When you subscribe to updates through the Resources newsletter form, we collect your Email Address, track your subscription and confirmation delivery status, and generate a unique, opaque unsubscribe token associated with your record.',
        'We do not collect passwords, payment card details, or unnecessary personal profiling data through our newsletter form.',
      ],
    },
    {
      id: 'purpose-of-collection',
      heading: '3. Purpose of Collecting Information',
      paragraphs: [
        'RAADAIL uses collected information strictly for legitimate communication and service-delivery preparation:',
      ],
      bullets: [
        'Reviewing project enquiries and scheduling requested discovery conversations',
        'Preparing project scope proposals, architecture recommendations, and estimates',
        'Sending transactional enquiry acknowledgements and internal team enquiry alerts',
        'Delivering newsletter confirmation emails and occasional educational technology guides to consenting subscribers',
        'Protecting forms and API endpoints against automated spam, duplicate submissions, and abuse',
      ],
    },
    {
      id: 'storage-and-security',
      heading: '4. How Information Is Stored and Protected',
      paragraphs: [
        'We follow practical security hygiene across our frontend and backend systems to safeguard submitted details:',
      ],
      bullets: [
        'All client inputs are validated and sanitized on the backend before persistence',
        'Database connection strings, SMTP keys, and operational secrets are kept strictly on the backend server and never exposed in browser code',
        'API endpoints apply strict CORS allowlists, security HTTP headers, request size limits, and rate limiting',
        'Newsletter unsubscribe links use cryptographically random, opaque tokens rather than exposing email addresses or account identifiers in URLs',
      ],
      notice:
        'No internet transmission or storage system can guarantee absolute security; however, we restrict data collection to what is directly needed for communication.',
    },
    {
      id: 'third-party-services',
      heading: '5. Third-Party Services Used',
      paragraphs: [
        'To operate enquiry management, database storage, and email delivery reliably, RAADAIL currently integrates the following infrastructure providers:',
      ],
      bullets: [
        'MongoDB Atlas — cloud database service used to store submitted project enquiries and newsletter subscription statuses securely',
        'Brevo (SMTP Relay) — transactional email delivery provider used to dispatch enquiry acknowledgements, internal team alerts, newsletter confirmations, and opt-out-compliant updates',
      ],
      notice:
        'Each third-party service processes data solely to enable database persistence and email transport in accordance with its applicable platform security controls.',
    },
    {
      id: 'data-retention',
      heading: '6. Data Retention',
      paragraphs: [
        'Project enquiry records are retained only for as long as reasonably necessary to evaluate your request, conduct follow-up communication, or maintain standard business correspondence records.',
        'If you unsubscribe from newsletter communications, your record is retained with an unsubscribed status rather than immediately deleted from our suppression list so that we can ensure your email address is not inadvertently subscribed to marketing campaigns again without your explicit new consent.',
      ],
    },
    {
      id: 'user-rights-deletion',
      heading: '7. Your Rights and Data Deletion Requests',
      paragraphs: [
        'You remain in control of the information you share with RAADAIL. At any time, you may request:',
      ],
      bullets: [
        'Immediate opt-out from newsletter updates via our public Unsubscribe page or any newsletter email link',
        'Confirmation of whether your contact enquiry or email address is stored by RAADAIL',
        'Correction or update of inaccurate contact details you submitted',
        'Permanent deletion of your project enquiry records or suppression-free removal by writing to contact@raadail.com',
      ],
    },
    {
      id: 'privacy-contact',
      heading: '8. Contact Information',
      paragraphs: [
        'For privacy questions, consent updates, or data access/deletion requests, please contact RAADAIL – IT Services & Business Solutions directly:',
        'Email: contact@raadail.com • Location: Visakhapatnam, Andhra Pradesh, India.',
      ],
    },
  ],
}

export const TERMS_AND_CONDITIONS_CONTENT: LegalPageContent = {
  eyebrow: 'Legal Information • Terms & Conditions',
  title: 'Terms & Conditions',
  subtitle:
    'General terms governing access to the RAADAIL – IT Services & Business Solutions website, informational content, and project enquiry workflows.',
  statusBadge: 'Drafted for Publication • Pending Final Owner Review',
  reviewNotice:
    'Development Note: Registered corporate entity details, formal physical office address (if applicable), and governing law / dispute-resolution clauses are intentionally left general until confirmed by the RAADAIL company owner.',
  contactPrompt:
    'Questions regarding these Terms & Conditions or commercial service agreements can be sent to contact@raadail.com.',
  sections: [
    {
      id: 'website-usage',
      heading: '1. Website Usage',
      paragraphs: [
        'By accessing and browsing the RAADAIL website, you agree to use it solely for lawful informational and business-enquiry purposes.',
        'You agree not to attempt unauthorized access to backend APIs, bypass rate limits, submit automated spam through enquiry or newsletter forms, or interfere with website availability.',
      ],
    },
    {
      id: 'service-descriptions',
      heading: '2. Service Descriptions and Showcase Materials',
      paragraphs: [
        'Information on this website describes RAADAIL’s service capabilities across software development, web and mobile development, e-commerce solutions, cloud computing, DevOps & automation, AI & business automation, IT consulting, and UI/UX design.',
        'Concept demonstrations featured on the Our Work page and guides published under Resources are provided purely as architectural and educational examples. Unless explicitly documented in a signed client contract, website descriptions do not constitute guaranteed performance metrics, delivery timelines, or certified compliance claims.',
      ],
    },
    {
      id: 'enquiry-quotation-process',
      heading: '3. Enquiry and Quotation Process',
      paragraphs: [
        'Submitting a project enquiry through our Contact Us form or exchanging preliminary emails initiates a discovery discussion only. It does not create a binding client relationship, project commitment, or fixed quotation.',
        'Any budget range selected in the enquiry form serves solely as an initial planning reference. Formal scope, pricing, delivery milestones, support obligations, and acceptance criteria are established only through a mutually agreed written proposal or Statement of Work.',
      ],
    },
    {
      id: 'intellectual-property',
      heading: '4. Intellectual Property',
      paragraphs: [
        'The RAADAIL name, brand marks, visual design layout, original artwork, and written materials published on this website belong to RAADAIL – IT Services & Business Solutions unless otherwise noted, and may not be copied or redistributed as your own branding or commercial site.',
        'Ownership and licensing terms for custom software, designs, or deliverables created for a client engagement are governed exclusively by the written project agreement executed for that engagement.',
      ],
    },
    {
      id: 'third-party-links',
      heading: '5. Third-Party Services and External Links',
      paragraphs: [
        'Our website infrastructure uses third-party providers (such as MongoDB Atlas and Brevo) to store enquiries and deliver transactional communications, and may occasionally reference external technology standards or tools.',
        'RAADAIL is not responsible for the independent terms, availability, or privacy practices of external websites or third-party platforms outside our direct operational control.',
      ],
    },
    {
      id: 'limitation-of-liability',
      heading: '6. Limitation of Liability',
      paragraphs: [
        'This public website and its informational guides are provided on an "as is" and "as available" basis for general informational use.',
        'To the fullest extent permitted by applicable law, RAADAIL shall not be liable for any indirect, incidental, consequential, or business-interruption damages arising out of access to, reliance upon, or temporary unavailability of this informational website.',
      ],
      notice:
        'Specific liability caps, warranties, and service-level commitments for paid client software engagements are defined separately in signed project contracts.',
    },
    {
      id: 'changes-to-terms',
      heading: '7. Changes to These Terms',
      paragraphs: [
        'RAADAIL may revise these Terms & Conditions from time to time to reflect updates to our website features, operational tools, or applicable legal requirements. Updated versions take effect when published on this page.',
      ],
      notice:
        'Company Owner Review Required: Exact corporate registration name, governing jurisdiction (e.g., courts in Andhra Pradesh, India), and formal notice provisions should be confirmed prior to commercial launch.',
    },
    {
      id: 'terms-contact',
      heading: '8. Contact Information',
      paragraphs: [
        'If you have questions regarding these Terms & Conditions or wish to request formal engagement terms, contact us at:',
        'Email: contact@raadail.com • Location: Visakhapatnam, Andhra Pradesh, India.',
      ],
    },
  ],
}
