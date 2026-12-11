import type { CommonCopy } from "@/copy/en/common";

/**
 * Italian copy for the global chrome. Same claims as the English module,
 * translated, never rewritten: a rating, a limit or a price here must match
 * the English string and the store listing it comes from.
 */
export const common: CommonCopy = {
  languageSwitcher: {
    label: "EN",
    ariaLabel: "English",
  },
  header: {
    products: "Prodotti",
    resources: "Risorse",
    allProducts: "Vedi tutti i prodotti",
    resourceDescriptions: {
      "/overview": "Tutti i prodotti e il ruolo di ciascuno, in una sola pagina.",
      "/docs": "Configurazione, esportazioni e guide all'uso responsabile.",
      "/blog": "Guide pratiche sul software su misura per le piccole imprese.",
      "/faq": "Risposte brevi su prezzi, piani e assistenza.",
    },
    getEmailMagnetFree: "Scarica EmailMagnet gratis",
    startProject: "Contiamo le tue ore, gratis",
    openNavigation: "Apri il menu",
    closeNavigation: "Chiudi il menu",
    navigationTitle: "Menu di Dentoku Dev",
    logoAlt: "Logo Dentoku Dev",
  },
  footer: {
    linkedinAria: "Dentoku Dev su LinkedIn",
    xAria: "Dentoku Dev su X",
    copyright: "© 2026 Dentoku Dev. Tutti i diritti riservati.",
    cookiePreferences: "Preferenze cookie",
    logoAlt: "Logo Dentoku Dev",
    contactLead: "Scrivici. Ti risponde chi scrive il codice.",
    backToTop: "Torna su",
  },
  cookieBanner: {
    dialogAria: "Consenso ai cookie",
    title: "Rispettiamo la tua privacy",
    preferencesTitle: "Preferenze cookie",
    closeAria: "Rifiuta i cookie non essenziali e chiudi",
    closeNote: "La X rifiuta quelli non essenziali.",
    intro: {
      before:
        "Usiamo cookie necessari e, solo con il tuo consenso, cookie di analisi e di marketing: leggi la",
      link: "Cookie Policy",
      after: ".",
    },
    categories: {
      necessary: {
        title: "Strettamente necessari",
        description:
          "Necessari al funzionamento del sito e per ricordare la tua scelta sui cookie. Sempre attivi.",
      },
      analytics: {
        title: "Analisi",
        description:
          "Google Analytics e metriche d'uso rispettose della privacy che ci aiutano a migliorare il sito.",
      },
      marketing: {
        title: "Marketing",
        description:
          "Tag di Google Ads usati per misurare le conversioni delle campagne. Disattivi finché non li autorizzi.",
      },
    },
    rejectAll: "Rifiuta tutti",
    saveChoices: "Salva le scelte",
    acceptAll: "Accetta tutti",
    managePreferences: "Gestisci le preferenze",
  },
  exitIntent: {
    closeAria: "Chiudi",
    title: "Prima di andare, scarica la checklist sulla conformità",
    body: "La checklist GDPR e CAN-SPAM che usiamo per trasformare le email estratte in liste a cui puoi davvero scrivere. Ricevi il PDF e unisciti a commerciali, recruiter e team growth che valutano EmailMagnet 5.0★.",
    previewAlt: "La pagina della checklist: sei passaggi, ognuno con due caselle da spuntare",
    emailPlaceholder: "tu@azienda.com",
    emailAria: "Indirizzo email",
    sending: "Invio in corso…",
    submit: "Inviami la checklist",
    genericError: "Qualcosa è andato storto, riprova.",
    tooMany: "Troppe iscrizioni, riprova tra poco.",
    consent: {
      before:
        "Ti invieremo ogni tanto guide e aggiornamenti sui prodotti. Niente spam, puoi disiscriverti quando vuoi. Leggi la nostra",
      link: "Informativa sulla privacy",
      after: ".",
    },
    successTitle: "La tua checklist è pronta",
    successBody:
      "Grazie per l'iscrizione. Scarica la tua copia qui sotto e tieni d'occhio la casella di posta per le prossime guide.",
    download: "Scarica la checklist",
  },
  contactForm: {
    firstName: "Nome",
    lastName: "Cognome",
    email: "Email",
    topic: "Argomento",
    message: "Messaggio",
    firstNamePlaceholder: "Nome",
    lastNamePlaceholder: "Cognome",
    emailPlaceholder: "Email",
    messagePlaceholder: "Raccontaci cosa vuoi realizzare o su cosa ti serve aiuto.",
    selectTopic: "Seleziona un argomento",
    requiredSr: " obbligatorio",
    topics: [
      { value: "EmailMagnet", label: "EmailMagnet" },
      { value: "ClickPilot AI", label: "ClickPilot AI" },
      { value: "Volume Control PRO", label: "Volume Control PRO" },
      { value: "Countdown321", label: "Countdown321" },
      { value: "A new project", label: "Un nuovo progetto" },
      { value: "General inquiry", label: "Richiesta generica" },
    ],
    business: "Azienda",
    businessPlaceholder: "Nome dell’azienda",
    timing: "Quando vuoi partire?",
    selectTiming: "Seleziona",
    optional: "(facoltativo)",
    timings: [
      { value: "Within 30 days", label: "Subito, entro 30 giorni" },
      { value: "In 1-3 months", label: "Tra 1 e 3 mesi" },
      { value: "Exploring", label: "Sto valutando" },
    ],
    consent:
      "Inviando questo modulo confermi di aver letto e accettato l’Informativa sulla privacy.",
    incomplete: "Compila nome, cognome, un’email valida e il messaggio prima di inviare.",
    success:
      "Dovrebbe aprirsi la tua app di posta con il messaggio pronto da inviare. Se non succede, scrivici direttamente a {email}.",
    submit: "Invia il messaggio",
  },
  notFound: {
    title: "Pagina non trovata",
    body: "La pagina che hai richiesto non esiste.",
    home: "Torna alla home",
    productsTitle: "Il software che pubblichiamo",
    productsCaption:
      "Forse cercavi uno dei nostri prodotti. Li costruiamo, pubblichiamo e manteniamo noi.",
    productsLink: "Vedi tutti i prodotti",
    pagesTitle: "Dove andare",
    pages: [
      { label: "Home", href: "/", description: "Cosa costruiamo e come si parte." },
      { label: "Chi siamo", href: "/about", description: "Chi siamo e come lavoriamo." },
      { label: "Contatti", href: "/contact", description: "Scrivici, o conta le tue ore." },
      { label: "Blog", href: "/blog", description: "Guide e articoli sul software su misura." },
    ],
  },
  leadMagnet: {
    title: "Trasformala in una lista a cui puoi davvero scrivere",
    body: "Ricevi la checklist di conformità GDPR e CAN-SPAM che usiamo per qualificare i contatti estratti prima di qualsiasi attività di outreach. Un PDF di una pagina.",
    emailPlaceholder: "tu@azienda.com",
    emailAria: "Indirizzo email",
    sending: "Invio in corso…",
    submit: "Inviami la checklist",
    consent: "Ti invieremo ogni tanto guide e aggiornamenti sui prodotti. Niente spam, puoi disiscriverti quando vuoi.",
    successTitle: "La tua checklist è pronta",
    successBody:
      "Grazie per l'iscrizione. Scarica la tua copia qui sotto e tieni d'occhio la casella di posta per le prossime guide.",
    download: "Scarica la checklist",
    genericError: "Qualcosa è andato storto, riprova.",
    tooMany: "Troppe iscrizioni, riprova tra poco.",
  },
};
