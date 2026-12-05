/**
 * All site copy and contact settings, English source (design-spec.md §6).
 *
 * Every `[CONFIRM]` placeholder from the spec lives in this file, so
 * replacing them before launch is a one-file job. When more locales are
 * added, this file becomes `content/en.ts` and siblings.
 */

export const SETTINGS = {
  /** [CONFIRM] placeholder number from the spec. */
  phone: "(416) 555-0123",
  phoneHref: "tel:+14165550123",
  email: "hello@filamentplatform.com",
  /** [CONFIRM] */
  hours: "Mon–Fri, 9am–6pm",
  area: "Greater Toronto Area",
  /** [CONFIRM] reply time shown after the form is sent. */
  replySla: "within one business day",
} as const;

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work & demo" },
  { href: "/story", label: "Our story" },
  { href: "/free", label: "Free offers" },
  { href: "/contact", label: "Contact" },
] as const;

export const QUOTE_HREF = "/contact?intent=quote";

export type IconName =
  | "clock"
  | "ruler"
  | "pin"
  | "zap"
  | "calendar"
  | "bag"
  | "file"
  | "dashboard"
  | "users"
  | "sparkles"
  | "pencil"
  | "message"
  | "search"
  | "ear"
  | "hammer"
  | "phone";

export const HOME = {
  eyebrow: "Custom software for GTA small businesses",
  headlineWords: ["Software", "that", "fits", "your", "shop,"],
  headlineAccent: "not the other way around.",
  sub: "We build the booking, ordering and quoting tools your business actually needs. Fast, affordable, and local.",
  cta: "Get a free quote",
  promisesTitle: "What you get",
  offersTitle: "Start with something free",
  secondary: [
    { href: "/work#demo", label: "Prefer to look first? Try a demo" },
    { href: `mailto:${SETTINGS.email}`, label: "Or just email us" },
  ],
};

export const PROMISES: { icon: IconName; title: string; line: string }[] = [
  { icon: "clock", title: "Saves you time", line: "Fewer calls, fewer spreadsheets, more time for customers." },
  { icon: "ruler", title: "Built exactly for you", line: "Your workflow, your rules. Not a template." },
  { icon: "pin", title: "Local and easy to reach", line: "We're right here in the GTA. Call us, we pick up." },
  { icon: "zap", title: "Fast and affordable", line: "Small, focused tools, delivered in weeks." },
];

export const SERVICES_PAGE = {
  title: "What we build",
  intro: "If it's eating your time, we can probably build something for it.",
  stepsTitle: "How it works",
  cta: "Get a free quote",
};

export const SERVICES: { icon: IconName; title: string; line: string }[] = [
  { icon: "calendar", title: "Online booking", line: "Customers pick a time. You get a text." },
  { icon: "bag", title: "Ordering and pickup", line: "Take orders online without paying big app fees." },
  { icon: "file", title: "Quotes and invoices", line: "Send a clean quote in minutes, not evenings." },
  { icon: "dashboard", title: "Simple dashboards", line: "See today's sales, bookings and stock at a glance." },
  { icon: "users", title: "Customer lists and reminders", line: "Bring regulars back with friendly reminders." },
  { icon: "sparkles", title: "Something else", line: "Tell us the problem. We'll sketch a fix for free." },
];

/** [CONFIRM timeline] */
export const STEPS = [
  { title: "Chat", line: "15 minutes, free" },
  { title: "Mock-up", line: "See it before you pay" },
  { title: "Build", line: "Usually 2–6 weeks" },
];

export const WORK_PAGE = {
  title: "Things we've made",
  demoEyebrow: "Try it",
  demoTitle: "A booking page, in about ten seconds",
  demoCta: "Want one like this? Get a free quote",
  projectsTitle: "Recent projects",
};

/** [CONFIRM] Samples until real projects ship. Set `published: false` to hide one. */
export const PROJECTS = [
  {
    title: "Bakery pre-order page",
    type: "Bakery",
    result: "Cut phone orders by half",
    tags: ["Ordering", "Pickup times"],
    isSample: true,
    published: true,
  },
  {
    title: "Salon booking with text reminders",
    type: "Hair salon",
    result: "No-shows down from weekly to rare",
    tags: ["Booking", "Reminders"],
    isSample: true,
    published: true,
  },
  {
    title: "One-page quote builder",
    type: "Renovation contractor",
    result: "Quotes go out same day, not Sunday night",
    tags: ["Quotes", "PDF"],
    isSample: true,
    published: true,
  },
];

export const STORY_PAGE = {
  title: "Why we started",
  /** [CONFIRM] real story */
  paragraphs: [
    "We're a small team of builders from the GTA who love making things work. We kept meeting shop owners stuck with software that didn't fit: too expensive, too complicated, or built for someone else.",
    "So we started making small, custom tools instead. One business at a time, built around how you already work.",
    "We're local, we answer the phone, and we'd rather solve your problem than sell you a subscription.",
  ],
  valuesTitle: "How we work",
  values: [
    { icon: "ear" as IconName, title: "Listen first", line: "We learn how your day actually runs before we suggest anything." },
    { icon: "hammer" as IconName, title: "Build small, build right", line: "One tool that does its job beats ten features you never use." },
    { icon: "phone" as IconName, title: "Stay reachable", line: "Real people, real phone number, after launch too." },
  ],
  cta: "Say hello",
};

export type Intent = "quote" | "mockup" | "consult" | "audit" | "other";

export const OFFERS: { intent: Intent; icon: IconName; title: string; line: string; time: string; cta: string }[] = [
  {
    intent: "mockup",
    icon: "pencil",
    title: "Free mock-up",
    line: "We sketch what your tool could look like, before you spend a dollar.",
    time: "Ready in about a week",
    cta: "Ask for a mock-up",
  },
  {
    intent: "consult",
    icon: "message",
    title: "Free 15-minute consult",
    line: "A quick call to talk through your problem. No sales pitch.",
    time: "15 minutes",
    cta: "Book a call",
  },
  {
    intent: "audit",
    icon: "search",
    title: "Free workflow audit",
    line: "We look at how you work today and point out where time leaks.",
    time: "About an hour, at your shop or online",
    cta: "Request an audit",
  },
];

export const FREE_PAGE = {
  title: "Start free. No catch.",
  smallPrint: "No prices here because every tool is different. Your quote is free.",
};

export const INTENTS: { value: Intent; label: string }[] = [
  { value: "quote", label: "Get a quote" },
  { value: "mockup", label: "Free mock-up" },
  { value: "consult", label: "Free consult" },
  { value: "audit", label: "Workflow audit" },
  { value: "other", label: "Something else" },
];

export const CONTACT_PAGE = {
  title: "Let's talk",
  intro: "Tell us a bit about your business. A real person reads every message.",
  callLabel: "Call us",
  emailLabel: "Email us",
  serving: `Serving the ${SETTINGS.area}`,
  submit: "Send",
  success: `Thanks! We'll get back to you ${SETTINGS.replySla}.`,
  successNote: "Your email app should open with the message ready to send. If it didn't, email us directly at",
};
