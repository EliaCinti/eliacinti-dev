import type { Language, ProjectFormat, ProjectStatus } from './projects';

interface Principle {
  title: string;
  body: string;
}

export interface SiteCopy {
  metaTitle: string;
  metaDescription: string;
  skipToContent: string;
  nav: {
    projects: string;
    about: string;
    contact: string;
    switchLangLabel: string;
    switchThemeToDark: string;
    switchThemeToLight: string;
  };
  hero: {
    headlineLines: [string, string];
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
    portraitHint: string;
  };
  featured: {
    eyebrow: string;
    heading: string;
    openSite: string;
  };
  directory: {
    heading: string;
    subtext: string;
    filters: Record<'all' | ProjectStatus, string>;
    statusLabels: Record<ProjectStatus, string>;
    formatLabels: Record<ProjectFormat, string>;
    visitAction: string;
    expandAction: string;
    collapseAction: string;
    emptyState: string;
  };
  about: {
    heading: string;
    meta: string;
    paragraphs: [string, string];
    principles: Principle[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtext: string;
    primaryCta: string;
    copiedEmail: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
}

export const COPY: Record<Language, SiteCopy> = {
  it: {
    metaTitle: 'Elia Cinti',
    metaDescription:
      'Elia Cinti. Progetto e costruisco software, sistemi, infrastrutture e hardware per trasformare idee in strumenti concreti.',
    skipToContent: 'Vai al contenuto principale',
    nav: {
      projects: 'Progetti',
      about: 'Chi sono',
      contact: 'Contatti',
      switchLangLabel: 'Cambia lingua',
      switchThemeToDark: 'Attiva tema scuro',
      switchThemeToLight: 'Attiva tema chiaro',
    },
    hero: {
      headlineLines: ['Costruisco sistemi, software', 'e hardware per problemi reali.'],
      subtext:
        'Sono Elia Cinti, studente di Ingegneria Informatica a Roma. Qui trovi i miei progetti attivi, i cantieri aperti e ciò che sto preparando.',
      primaryCta: 'Esplora i progetti',
      secondaryCta: 'GitHub',
      portraitAlt: 'Ritratto di Elia Cinti',
      portraitHint: 'Inserisci la tua foto in public/photo.jpg',
    },
    featured: {
      eyebrow: 'In evidenza',
      heading: 'Online ora',
      openSite: 'Apri sito',
    },
    directory: {
      heading: 'Tutti i progetti',
      subtext:
        'Un indice vivo: seleziona un progetto live per aprire il suo sito, oppure espandi quelli in corso e futuri per leggerne il percorso.',
      filters: {
        all: 'Tutti',
        live: 'Realizzati',
        'in-progress': 'In corso',
        upcoming: 'Futuri',
      },
      statusLabels: {
        live: 'Live',
        'in-progress': 'In corso',
        upcoming: 'In cantiere',
      },
      formatLabels: {
        product: 'Sito attivo',
        story: 'Racconto tecnico',
        stealth: 'Riservato',
      },
      visitAction: 'Apri',
      expandAction: 'Dettagli',
      collapseAction: 'Chiudi',
      emptyState: 'Nessun progetto in questa categoria al momento.',
    },
    about: {
      heading: "Un laboratorio aperto, dal codice all'hardware.",
      meta: 'Ingegneria Informatica, Università di Roma Tor Vergata',
      paragraphs: [
        "Non mi definisco attraverso una sola nicchia tecnologica. Studio ingegneria ma imparo soprattutto costruendo: mi sposto dal software applicativo alle architetture AI, dal self-hosting domestico fino al design hardware.",
        'Ogni progetto nasce da una frizione concreta e ha il proprio spazio dedicato. Alcuni diventano strumenti aperti da usare subito, altri sono esperimenti personali che documento attraverso il loro racconto tecnico.',
      ],
      principles: [
        {
          title: 'Visione di sistema',
          body: 'Scegliere il mezzo più giusto per il problema, che sia un programma, un server personale o un dispositivo fisico.',
        },
        {
          title: 'Imparare costruendo',
          body: "Portare le idee fuori dalla teoria il prima possibile e misurarle con l'uso quotidiano reale.",
        },
        {
          title: 'Strumenti che scalano',
          body: 'Costruire cose veloci, pulite e leggibili, progettate per rimanere solide quando la complessità cresce.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contatti',
      heading: 'Costruiamo qualcosa di interessante.',
      subtext:
        'Se vuoi confrontarti su un progetto, una collaborazione o un problema tecnico stimolante, scrivimi pure.',
      primaryCta: 'Scrivimi una email',
      copiedEmail: 'Email copiata',
    },
    footer: {
      rights: 'Elia Cinti',
      backToTop: 'Torna su',
    },
  },
  en: {
    metaTitle: 'Elia Cinti',
    metaDescription:
      'Elia Cinti. Designing and building software, systems, infrastructure, and hardware to solve real problems.',
    skipToContent: 'Skip to main content',
    nav: {
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
      switchLangLabel: 'Switch language',
      switchThemeToDark: 'Switch to dark mode',
      switchThemeToLight: 'Switch to light mode',
    },
    hero: {
      headlineLines: ['Building systems, software,', 'and hardware for real problems.'],
      subtext:
        'I am Elia Cinti, a Computer Engineering student in Rome. This is the index of what I have shipped, what I am building, and what comes next.',
      primaryCta: 'Explore projects',
      secondaryCta: 'GitHub',
      portraitAlt: 'Portrait of Elia Cinti',
      portraitHint: 'Place your portrait at public/photo.jpg',
    },
    featured: {
      eyebrow: 'Featured',
      heading: 'Live now',
      openSite: 'Open site',
    },
    directory: {
      heading: 'All projects',
      subtext:
        'A living index: jump directly to live project sites, or expand active builds and upcoming work to read the story behind them.',
      filters: {
        all: 'All',
        live: 'Shipped',
        'in-progress': 'In progress',
        upcoming: 'Upcoming',
      },
      statusLabels: {
        live: 'Live',
        'in-progress': 'In progress',
        upcoming: 'Upcoming',
      },
      formatLabels: {
        product: 'Live site',
        story: 'Engineering story',
        stealth: 'Stealth',
      },
      visitAction: 'Open',
      expandAction: 'Details',
      collapseAction: 'Close',
      emptyState: 'No projects in this category yet.',
    },
    about: {
      heading: 'An open workshop, from code to hardware.',
      meta: 'Computer Engineering, University of Rome Tor Vergata',
      paragraphs: [
        'I do not anchor my work to a single niche. I study engineering and learn by building end to end, moving freely across software tools, AI architectures, personal infrastructure, and physical hardware.',
        'Every project starts from a concrete friction and gets its own dedicated home. Some ship as open tools anyone can use today, while others live as technical stories documenting how they were built.',
      ],
      principles: [
        {
          title: 'Systems thinking',
          body: 'Pick the right medium for the problem, whether that is a local app, a home server, or a physical device.',
        },
        {
          title: 'Learn by building',
          body: 'Move ideas out of theory early and test them against real, everyday workflows.',
        },
        {
          title: 'Built to scale',
          body: 'Craft fast, legible tools designed to stay coherent as ambition and complexity grow.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      heading: "Let's build something worth making.",
      subtext:
        'Always open to talking with engineers, builders, and curious people working on interesting problems.',
      primaryCta: 'Send an email',
      copiedEmail: 'Email copied',
    },
    footer: {
      rights: 'Elia Cinti',
      backToTop: 'Back to top',
    },
  },
};

export const CONTACT_EMAIL = 'cintielia21@gmail.com';
export const GITHUB_URL = 'https://github.com/eliacinti';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/elia-cinti-730191254/';
