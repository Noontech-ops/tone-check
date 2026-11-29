const PATTERNS = [
  // Passive-aggressive markers
  {
    regex: /\b(per my (last|previous) (email|message|note))/gi,
    intent: "referencing prior context",
    reads: "passive-aggressive",
    severity: 0.8,
    category: "passive-aggressive"
  },
  {
    regex: /\b(as I (mentioned|said|noted|stated)( (before|earlier|previously|in the meeting|last time))?)/gi,
    intent: "providing context",
    reads: "passive-aggressive",
    severity: 0.7,
    category: "passive-aggressive"
  },
  {
    regex: /\b(as (previously|already) (stated|mentioned|discussed|noted))/gi,
    intent: "referencing prior discussion",
    reads: "passive-aggressive",
    severity: 0.75,
    category: "passive-aggressive"
  },
  {
    regex: /\b(going forward|in the future),?\s/gi,
    intent: "setting expectations",
    reads: "scolding",
    severity: 0.5,
    category: "passive-aggressive"
  },
  {
    regex: /\b(friendly reminder|gentle reminder)\b/gi,
    intent: "being polite",
    reads: "passive-aggressive",
    severity: 0.6,
    category: "passive-aggressive"
  },

  // Condescending markers
  {
    regex: /\b(actually),?\s/gi,
    intent: "clarifying",
    reads: "condescending",
    severity: 0.5,
    category: "condescending"
  },
  {
    regex: /\b(obviously|clearly|of course)\b/gi,
    intent: "emphasizing",
    reads: "condescending",
    severity: 0.6,
    category: "condescending"
  },
  {
    regex: /\b(it'?s (pretty |quite )?(simple|easy|straightforward|basic|not that (hard|difficult|complicated)))\b/gi,
    intent: "being encouraging",
    reads: "condescending",
    severity: 0.7,
    category: "condescending"
  },
  {
    regex: /\b(if you (just )?(think about it|read (it|the docs|the documentation)))\b/gi,
    intent: "being helpful",
    reads: "condescending",
    severity: 0.7,
    category: "condescending"
  },
  {
    regex: /\b(does that make sense\??)\b/gi,
    intent: "checking understanding",
    reads: "condescending",
    severity: 0.4,
    category: "condescending"
  },

  // Hedge-then-attack
  {
    regex: /\b(no offen[sc]e,?\s*but)\b/gi,
    intent: "softening feedback",
    reads: "about to offend",
    severity: 0.8,
    category: "hedge-attack"
  },
  {
    regex: /\b(with all due respect)\b/gi,
    intent: "being respectful",
    reads: "about to be disrespectful",
    severity: 0.8,
    category: "hedge-attack"
  },
  {
    regex: /\b(don'?t take this (the wrong way|personally),?\s*but)\b/gi,
    intent: "softening",
    reads: "about to say something personal",
    severity: 0.7,
    category: "hedge-attack"
  },
  {
    regex: /\b(not to be (rude|mean|harsh),?\s*but)\b/gi,
    intent: "softening",
    reads: "about to be rude",
    severity: 0.75,
    category: "hedge-attack"
  },
  {
    regex: /\b(I'?m (just )?saying)\b/gi,
    intent: "stating a point",
    reads: "defensive",
    severity: 0.4,
    category: "hedge-attack"
  },

  // Minimizers
  {
    regex: /\b(I?\s*just (think|thought|feel|felt|wanted))\b/gi,
    intent: "sharing a view",
    reads: "undermining own position",
    severity: 0.3,
    category: "minimizer"
  },
  {
    regex: /\b(just a (thought|suggestion|idea|question|quick question))\b/gi,
    intent: "being humble",
    reads: "devaluing own contribution",
    severity: 0.3,
    category: "minimizer"
  },
  {
    regex: /\b(sorry to bother|sorry for (asking|bothering))\b/gi,
    intent: "being polite",
    reads: "unnecessarily apologetic",
    severity: 0.35,
    category: "minimizer"
  },

  // Question-as-command
  {
    regex: /\b(can you (please )?(just |go ahead and )?)/gi,
    intent: "making a request",
    reads: "command disguised as question",
    severity: 0.35,
    category: "question-command"
  },
  {
    regex: /\b(could you (please )?(make sure|ensure))\b/gi,
    intent: "requesting",
    reads: "directive disguised as question",
    severity: 0.4,
    category: "question-command"
  },

  // Shouting
  {
    regex: /\b([A-Z]{3,})\b/g,
    intent: "emphasizing",
    reads: "shouting",
    severity: 0.6,
    category: "shouting",
    filter: (match) => !['CEO','CTO','CFO','COO','API','URL','HTML','CSS','JSON','SQL','AWS','PDF','FAQ','FYI','ASAP','EOD','WFH','OOO','PTO','KPI','ROI','SLA','MVP','POC','ETA','TBD','TBA','QA','PM','HR','IT','US','UK','EU','AM','PM','OK'].includes(match)
  }
];

const TERSE_PHRASES = [
  /^(sure|fine|ok|okay|k|yep|yup|nope|no|yes|noted|thanks|thx|cool|right|got it|will do|sounds good|works for me)\.?\s*$/i
];

const GREETING_PATTERNS = [
  /^(hi|hey|hello|dear|good (morning|afternoon|evening))\b/i,
  /^(hope (this|you|all|everything))/i
];

const CLOSING_PATTERNS = [
  /(thanks|thank you|regards|best|cheers|sincerely|take care|talk soon|let me know)/i
];
