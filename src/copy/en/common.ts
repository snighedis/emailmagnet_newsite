/**
 * English copy for the global chrome: header, footer, cookie banner,
 * exit-intent modal, contact form, 404 and lead-magnet form.
 * English is the form of truth: `CommonCopy` is derived from this object and
 * the Italian module must satisfy it, so a missing or extra key fails tsc.
 *
 * Plain data only (no JSX, no functions): the object is handed to client
 * components through LocaleProvider, so it must serialise.
 */
export const common = {
  languageSwitcher: {
    /** Short label of the OTHER language, shown in the header. */
    label: "IT",
    /** Full name of the other language, in that language, for assistive tech. */
    ariaLabel: "Italiano",
  },
  header: {
    products: "Products",
    resources: "Resources",
    allProducts: "See all products",
    resourceDescriptions: {
      "/overview": "Every product and where it fits, on one page.",
      "/docs": "Setup, exports, and responsible-use guides.",
      "/blog": "Practical guides on custom software and browser workflows.",
      "/faq": "Short answers on pricing, plans, and support.",
    } as Record<string, string>,
    getEmailMagnetFree: "Get EmailMagnet for free",
    startProject: "We count your hours, free",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    navigationTitle: "Dentoku Dev navigation",
    logoAlt: "Dentoku Dev logo",
  },
  footer: {
    linkedinAria: "Dentoku Dev on LinkedIn",
    xAria: "Dentoku Dev on X",
    copyright: "© 2026 Dentoku Dev. All rights reserved.",
    cookiePreferences: "Cookie preferences",
    logoAlt: "Dentoku Dev logo",
    contactLead: "Write to us. The person who replies writes the code.",
    backToTop: "Back to top",
  },
  cookieBanner: {
    dialogAria: "Cookie consent",
    title: "We value your privacy",
    preferencesTitle: "Cookie preferences",
    closeAria: "Reject non-essential cookies and close",
    closeNote: "The X rejects the non-essential ones.",
    intro: {
      before:
        "We use necessary cookies and, only with your consent, analytics and marketing cookies: read the",
      link: "Cookie Policy",
      after: ".",
    },
    categories: {
      necessary: {
        title: "Strictly necessary",
        description:
          "Required for the site to work and to remember your cookie choice. Always on.",
      },
      analytics: {
        title: "Analytics",
        description:
          "Google Analytics and privacy-friendly usage metrics that help us improve the site.",
      },
      marketing: {
        title: "Marketing",
        description:
          "Google Ads tags used to measure campaign conversions. Off unless you allow them.",
      },
    },
    rejectAll: "Reject all",
    saveChoices: "Save choices",
    acceptAll: "Accept all",
    managePreferences: "Manage preferences",
  },
  exitIntent: {
    closeAria: "Close",
    title: "The outreach compliance checklist",
    body: "One page, six steps to check before you email a list you built with EmailMagnet, from the source of each address to how long you keep it. GDPR and CAN-SPAM aware.",
    previewAlt: "The checklist's page: six steps, each with two boxes to tick",
    emailPlaceholder: "you@company.com",
    emailAria: "Email address",
    sending: "Sending…",
    submit: "Get the checklist",
    genericError: "Something went wrong, please try again.",
    tooMany: "Too many signups, please try again in a little while",
    consent: {
      before:
        "We'll email you occasional guides and product updates. No spam, unsubscribe anytime. See our",
      link: "Privacy Policy",
      after: ".",
    },
    successTitle: "Your checklist is ready",
    successBody:
      "Thanks for subscribing. Grab your copy below and look out for new guides in your inbox.",
    download: "Download the checklist",
  },
  contactForm: {
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    topic: "Topic",
    message: "Message",
    firstNamePlaceholder: "First name",
    lastNamePlaceholder: "Last name",
    emailPlaceholder: "Email",
    messagePlaceholder: "Tell us what you want to build, or what you need help with.",
    selectTopic: "Select a topic",
    requiredSr: " required",
    /** `value` is what reaches support and stays English; `label` is shown. */
    topics: [
      { value: "EmailMagnet", label: "EmailMagnet" },
      { value: "ClickPilot AI", label: "ClickPilot AI" },
      { value: "Volume Control PRO", label: "Volume Control PRO" },
      { value: "Countdown321", label: "Countdown321" },
      { value: "A new project", label: "A new project" },
      { value: "General inquiry", label: "General inquiry" },
    ],
    business: "Company",
    businessPlaceholder: "Company name",
    timing: "When do you want to start?",
    selectTiming: "Select a timing",
    optional: "(optional)",
    /** `value` reaches support in English, like the topics. */
    timings: [
      { value: "Within 30 days", label: "Now, within 30 days" },
      { value: "In 1-3 months", label: "In 1 to 3 months" },
      { value: "Exploring", label: "Just exploring" },
    ],
    consent:
      "By submitting this form, you confirm that you have read and accepted the Privacy Policy.",
    incomplete: "Fill first name, last name, a valid email, and message before sending.",
    /** `{email}` is replaced with the support address. */
    success:
      "Your email app should open with the message ready to send. If it doesn't, email us directly at {email}.",
    submit: "Send message",
  },
  notFound: {
    title: "Page not found",
    body: "The page you requested does not exist.",
    home: "Return home",
    productsTitle: "Our own software",
    productsCaption:
      "Maybe you were looking for one of our products. We build, publish and maintain them ourselves.",
    productsLink: "See all products",
    pagesTitle: "Where to go",
    pages: [
      { label: "Home", href: "/", description: "What we build, and how to start." },
      { label: "About", href: "/about", description: "Who we are and how we work." },
      { label: "Contact", href: "/contact", description: "Write to us, or count your hours." },
      { label: "Blog", href: "/blog", description: "Guides on custom software and lead research." },
    ],
  },
  leadMagnet: {
    title: "Turn this into a list you can actually send to",
    body: "Get the GDPR & CAN-SPAM compliance checklist we use to qualify extracted contacts before any outreach. Delivered as a one-page PDF.",
    emailPlaceholder: "you@company.com",
    emailAria: "Email address",
    sending: "Sending…",
    submit: "Get the checklist",
    consent: "We'll email you occasional guides and product updates. No spam, unsubscribe anytime.",
    successTitle: "Your checklist is ready",
    successBody:
      "Thanks for subscribing. Grab your copy below and look out for new guides in your inbox.",
    download: "Download the checklist",
    genericError: "Something went wrong, please try again.",
    tooMany: "Too many signups, please try again in a little while.",
  },
};

export type CommonCopy = typeof common;
