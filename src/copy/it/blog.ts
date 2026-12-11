import type { BlogCopy } from "../en/blog";

/**
 * Il blog in italiano elenca solo gli articoli tradotti, oggi quelli dello studio
 * per le piccole imprese: per questo l’indice parla di software su misura e non
 * delle guide a EmailMagnet, che restano in inglese. Le pagine indicate qui sotto
 * esistono tutte in italiano.
 */
export const blog: BlogCopy = {
  index: {
    meta: {
      title: "Blog: software su misura per piccole imprese",
      description:
        "Articoli di Dentoku Dev sul software su misura e sull’automazione per le piccole imprese: quanto costano, come sceglierli e come contare le ore di lavoro ripetitivo.",
    },
    breadcrumb: "Blog",
    title: ["Guide e", "articoli."],
    standfirst:
      "Articoli pratici sul software su misura e sull’automazione per le piccole imprese, scritti dallo studio che il software lo costruisce.",
    primaryCta: "Leggi l’ultimo articolo",
    secondaryCta: { label: "Consulenza AI", href: "/ai-consulting" },
    allArticles: "Tutti gli articoli",
    help: {
      title: "Hai una domanda dopo aver letto?",
      lead: "Scrivici: ti risponde chi scrive il codice.",
      linksTitle: "Parti dalle pagine principali",
      linksLabel: "Pagine collegate al blog",
      links: [
        { label: "Consulenza AI", href: "/ai-consulting" },
        { label: "Software per preventivi", href: "/quote-software" },
        { label: "Software house a Milano", href: "/software-house-milan" },
        { label: "Domande frequenti", href: "/faq" },
      ],
    },
  },

  post: {
    notFound: {
      title: "Articolo non trovato",
      description: "L’articolo che cerchi non esiste.",
    },
    allArticles: "Tutti gli articoli",
    by: "Di",
    published: "Pubblicato il",
    updated: "aggiornato il",
    tocLabel: "Indice",
    tocTitle: "In questa pagina",
    faqTitle: "Domande frequenti",
    coverCredit: { label: "Foto:", source: "su Pexels." },
    author: {
      writtenBy: "Scritto da",
      // Il ruolo resta in inglese, come su LinkedIn e nella pagina Fondatore.
      role: "Founder & AI Automation Specialist di Dentoku Dev",
      bio: "Sono Nicola Orlandi, fondatore di Dentoku Dev, uno studio software di Milano. Faccio l’analisi e scrivo il codice, con collaboratori scelti per ogni progetto, e lo studio costruisce e mantiene i propri prodotti (EmailMagnet, ClickPilot AI, Volume Control PRO e Countdown321). Scrivo di quello che costruiamo, non di teoria.",
      link: "Chi è il fondatore",
    },
    continueReading: "Continua a leggere",
    resourcesTitle: "Pagine correlate",
    resourcesLabel: "Pagine di Dentoku Dev collegate",
    showcase: {
      title: "Altro dallo studio",
      caption: "I nostri prodotti li costruiamo, li pubblichiamo e li manteniamo noi.",
    },
    topics: {
      studio: {
        cta: {
          title: "Quante ore al mese ti costa questo lavoro?",
          label: "Calcola le tue ore",
          href: "/#brief",
        },
        resources: [
          { label: "Consulenza AI per piccole imprese", href: "/ai-consulting" },
          { label: "Software per preventivi su misura", href: "/quote-software" },
          { label: "Software house a Milano", href: "/software-house-milan" },
          { label: "Scrivici", href: "/contact" },
        ],
      },
      // Le guide a EmailMagnet non sono tradotte: queste righe tengono la forma
      // del modulo inglese e non compaiono in nessuna pagina italiana.
      emailmagnet: {
        cta: {
          title: "Costruisci la prossima lista di contatti mentre navighi.",
          label: "Prova EmailMagnet gratis",
          href: "/emailmagnet",
        },
        resources: [
          { label: "EmailMagnet, estrattore di email per Chrome", href: "/emailmagnet" },
          { label: "EmailMagnet Free e PRO a confronto", href: "/pricing" },
          { label: "Come estrarre email con EmailMagnet", href: "/docs/getting-started" },
          { label: "Guida all’estrazione responsabile", href: "/docs/responsible-use" },
        ],
      },
    },
  },
};
