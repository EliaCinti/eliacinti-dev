export type Language = 'it' | 'en';
export type ProjectStatus = 'live' | 'in-progress' | 'upcoming';
export type ProjectFormat = 'product' | 'story' | 'stealth';

export interface LocalizedText {
  it: string;
  en: string;
}

export interface Project {
  id: string;
  name: LocalizedText;
  status: ProjectStatus;
  format: ProjectFormat;
  featured: boolean;
  domainLabel?: string;
  href?: string;
  category: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  availabilityNote?: LocalizedText;
  stack: string[];
  year: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'overmind',
    name: {
      it: 'Overmind',
      en: 'Overmind',
    },
    status: 'live',
    format: 'product',
    featured: true,
    domainLabel: 'overmind.eliacinti.dev',
    href: 'https://overmind.eliacinti.dev',
    category: {
      it: 'Orchestrazione AI',
      en: 'AI Orchestration',
    },
    tagline: {
      it: 'Coordinamento di team di agenti AI',
      en: 'Orchestration for AI agent teams',
    },
    summary: {
      it: 'Un sistema per dirigere più agenti su un obiettivo comune, conservando stato, decisioni e continuità del lavoro.',
      en: 'A system for coordinating multiple AI agents around one shared objective while preserving state, decisions, and continuity.',
    },
    details: {
      it: 'Progettato per portare ordine e tracciabilità nel lavoro multi-agente, con interfacce chiare e controllo diretto sul flusso.',
      en: 'Designed to bring clarity and traceability to multi-agent workflows with direct oversight over every step.',
    },
    stack: ['Rust', 'React', 'AI Agents'],
    year: '2026',
  },
  {
    id: 'wadachi',
    name: {
      it: 'Wadachi',
      en: 'Wadachi',
    },
    status: 'live',
    format: 'product',
    featured: true,
    domainLabel: 'wadachi.eliacinti.dev',
    href: 'https://wadachi.eliacinti.dev',
    category: {
      it: 'Memoria Semantica',
      en: 'Semantic Memory',
    },
    tagline: {
      it: 'Memoria persistente locale e Desk per assistenti AI',
      en: 'Local persistent memory and Desk for AI assistants',
    },
    summary: {
      it: 'Server MCP locale (v0.17.1) con memoria semantica, grafo associativo e Desk già integrato per mantenere contesto, decisioni e stato dei task tra sessioni.',
      en: 'Local MCP server (v0.17.1) with semantic memory, associative graph, and built-in Desk to preserve context, decisions, and active task state across sessions.',
    },
    details: {
      it: 'Archivio locale in Markdown indicizzato con SQLite ed embedding locali: combina memoria a lungo termine e Desk per riprendere i lavori in corso oltre la singola context window, senza dipendenze cloud.',
      en: 'Human-readable local Markdown store backed by SQLite and local embeddings: pairs long-term memory with Desk so in-flight work resumes cleanly across context windows, with zero cloud lock-in.',
    },
    stack: ['Python', 'MCP', 'SQLite'],
    year: '2026',
  },
  {
    id: 'feynotes',
    name: {
      it: 'FeyNotes',
      en: 'FeyNotes',
    },
    status: 'live',
    format: 'product',
    featured: true,
    domainLabel: 'feynotes.eliacinti.dev',
    href: 'https://feynotes.eliacinti.dev',
    category: {
      it: 'Studio e Conoscenza',
      en: 'Study & Knowledge',
    },
    tagline: {
      it: 'Dalle lezioni audio ad appunti navigabili',
      en: 'From lecture recordings to navigable notes',
    },
    summary: {
      it: 'Trasforma registrazioni universitarie in appunti strutturati, formule pulite e percorsi di ripasso pronti da consultare.',
      en: 'Turns university lecture audio into structured notes, clean formulas, and organized study material built for real review.',
    },
    details: {
      it: 'Nato per dare una seconda vita alle lezioni di ingegneria, unendo trascrizione, matematica formattata e struttura chiara.',
      en: 'Created to give engineering lectures a second life by combining transcription, crisp math formatting, and clear hierarchy.',
    },
    stack: ['Audio', 'Web', 'LaTeX'],
    year: '2026',
  },
  {
    id: 'cadence',
    name: {
      it: 'Cadence',
      en: 'Cadence',
    },
    status: 'in-progress',
    format: 'story',
    featured: false,
    category: {
      it: 'Voce e Flussi AI',
      en: 'Voice & AI Workflow',
    },
    tagline: {
      it: 'Trascrizione vocale rapida per lavorare con gli agenti',
      en: 'Fast voice transcription built for AI workflows',
    },
    summary: {
      it: 'Applicazione personale di trascrizione audio-testo pensata per dettare e dialogare in modo immediato con assistenti AI.',
      en: 'Personal speech-to-text application built for immediate, natural dictation inside daily AI assistant workflows.',
    },
    details: {
      it: "L'applicazione è già realizzata ed è parte del mio workflow quotidiano. Non sarà distribuita al pubblico, ma avrà un proprio sito dedicato che ne racconta architettura, scelte tecniche e utilizzo.",
      en: 'The application is already built and runs in my daily workflow. It will not be released as a public download, and will instead live on a dedicated site documenting its architecture and design decisions.',
    },
    availabilityNote: {
      it: 'App in uso, sito di racconto in arrivo',
      en: 'In daily use, story site coming soon',
    },
    stack: ['Voice', 'Transcription', 'Desktop'],
    year: '2026',
  },
  {
    id: 'agentic-home-server',
    name: {
      it: 'Home Server Agentico',
      en: 'Agentic Home Server',
    },
    status: 'in-progress',
    format: 'story',
    featured: false,
    category: {
      it: 'Infrastruttura Personale',
      en: 'Personal Infrastructure',
    },
    tagline: {
      it: 'Server domestico gestito da agenti locali',
      en: 'Self-hosted home server assisted by local agents',
    },
    summary: {
      it: 'Infrastruttura personale su misura per ospitare servizi in autonomia e automatizzare manutenzione e osservabilità via agenti AI.',
      en: 'Custom personal infrastructure designed to self-host services independently while automating operations through local AI agents.',
    },
    details: {
      it: 'Un cantiere vivo tra Linux, rete domestica, tunnel sicuri e orchestrazione locale. Come Cadence, non è un prodotto scaricabile ma un progetto documentato su un sito dedicato.',
      en: 'An active engineering build spanning Linux, home networking, secure tunnels, and local agent orchestration. Documented as a dedicated technical story site rather than a downloadable product.',
    },
    availabilityNote: {
      it: 'In costruzione, sito di racconto in arrivo',
      en: 'In progress, story site coming soon',
    },
    stack: ['Linux', 'Self-Hosting', 'AI Agents'],
    year: '2026',
  },
  {
    id: 'hardware-project',
    name: {
      it: 'Progetto Hardware (Top Secret)',
      en: 'Hardware Project (Top Secret)',
    },
    status: 'upcoming',
    format: 'stealth',
    featured: false,
    category: {
      it: 'Hardware & R&D',
      en: 'Hardware & R&D',
    },
    tagline: {
      it: 'Nuovo dispositivo fisico in fase riservata',
      en: 'New physical device currently in stealth',
    },
    summary: {
      it: "Un progetto interamente hardware, dall'elettronica al design fisico. Nome e obiettivi restano riservati fino al primo prototipo.",
      en: 'A project dedicated entirely to hardware, from electronics to industrial form. Name and goals stay under wraps until the first prototype.',
    },
    details: {
      it: "Segna il passo verso il mondo fisico: progettare l'oggetto completo, non solo il software che ci gira sopra. Aggiornamenti in arrivo appena pronto per essere mostrato.",
      en: 'A step into physical engineering: designing the complete object, not only the software running on it. More details once it is ready to share.',
    },
    availabilityNote: {
      it: 'Dettagli riservati',
      en: 'Details under wraps',
    },
    stack: ['Hardware', 'Embedded', 'Prototyping'],
    year: '2027',
  },
];
