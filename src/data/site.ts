// Organisation facts and repeated page content. Copy is from the approved mockup.

export const org = {
  name: "Tech for Social Justice",
  email: "techforsocialjustice@protonmail.com",
  phone: { display: "+32 485 456738", href: "tel:+32485456738" },
  // TODO(legal): Belgian law requires the full registered office address here.
  city: "Ghent, Belgium",
  legal: [
    "Tech for Social Justice is a Belgian non-profit association (vzw), founded in Ghent in October 2025.",
    "Enterprise number 1029.894.035",
    "RPR Gent, afdeling Gent",
  ],
  description:
    "Tech for Social Justice researches how technology affects people's rights, trains the communities living with it, and supports the groups building fairer tools.",
} as const;

export const mailto = (subject?: string): string =>
  `mailto:${org.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const nav = [
  { href: "#work", label: "What we do" },
  { href: "#focus", label: "Where we focus" },
  { href: "#join", label: "Work with us" },
] as const;

export type IconName =
  | "eye"
  | "filter"
  | "ranking"
  | "database"
  | "people"
  | "building"
  | "sprout";

export const harms: ReadonlyArray<{ icon: IconName; title: string; body: string }> = [
  {
    icon: "eye",
    title: "Surveillance",
    body: "Cameras and tracking tools watch more of our lives every year. A company sells them, a city, a school or an employer switches them on, and the people being watched are rarely asked.",
  },
  {
    icon: "filter",
    title: "Automated decisions",
    body: "Software now screens people for jobs, loans and visas. It learns from old data, so old biases come with it. People get turned down and never find out why.",
  },
  {
    icon: "ranking",
    title: "What you see online",
    body: "Social media decides which stories spread and which disappear. Someone wrote the rules that rank them, and some voices end up buried.",
  },
  {
    icon: "database",
    title: "Your personal data",
    body: "Apps and websites collect far more about us than they need, then sell or share it. Someone made that the business model, and most people never find out where their data ends up.",
  },
];

export const work = [
  {
    label: "Research",
    title: "We find out what is actually happening",
    body: "Most of what gets written about technology harm is written at a distance. We work with people who are close to it, gather real evidence of how a system behaves once it is switched on, and write it down so that it can be used. We don't campaign on assumptions, and nobody outside the organisation decides what we look into.",
  },
  {
    label: "Training and scholarships",
    title: "We put it in the hands of the people affected",
    body: "Evidence is worth nothing if it stays with researchers. We run workshops, training and courses for the communities living with these systems, on their rights and on how to protect themselves, and we fund scholarships for people who want to build human rights into their technical work.",
  },
  {
    label: "Ethical alternatives",
    title: "We back the people building something better",
    body: "There is a better version of nearly every one of these systems, and somebody is usually already building it in their spare time. We help them finish: mentoring, engineering and security review, research they can point to, introductions to the people who need the tool, and grants where we have the funds.",
  },
  {
    label: "Advocacy",
    title: "We take the evidence to the companies",
    body: "We go directly to the companies, engineering teams and platforms building these systems, evidence in hand, and argue for standards that put people ahead of the next release. We take no money from any of them, so we can say exactly what we found.",
  },
] as const;

export const issues = [
  "Media bias and manipulation",
  "Mass surveillance",
  "Algorithmic discrimination",
  "Biometric tracking",
  "Predatory data harvesting",
  "Digital labour exploitation",
  "Autonomous and digital weapons",
] as const;

export const audiences: ReadonlyArray<{ icon: IconName; title: string; body: string }> = [
  {
    icon: "people",
    title: "People",
    body: "The people on the receiving end. We map what they are exposed to and teach the practical basics of protecting their privacy and their rights.",
  },
  {
    icon: "building",
    title: "Companies",
    body: "The companies and engineering teams building and selling these systems. We push for accountability and for ethical engineering standards that hold up.",
  },
  {
    icon: "sprout",
    title: "Grassroots groups",
    body: "Local associations, collectives and advocacy groups already doing this work, usually with far less money than the problem deserves.",
  },
];

export const paths = [
  {
    title: "You are building an alternative",
    body: "A tool that does the same job without the surveillance, the ranking games or the data harvesting. We help you finish it and get it in front of people: mentoring, engineering and security review, the research to back it up, and introductions to the groups who need it.",
    cta: "Tell us what you are building",
    subject: "A project we are building",
  },
  {
    title: "Your community needs training",
    body: "Workshops and courses on digital rights, surveillance and how these systems really make decisions, run for the people living with them. Tell us who you work with and what they are facing.",
    cta: "Ask about a workshop",
    subject: "Training request",
  },
  {
    title: "You work in tech",
    body: "Engineers, researchers, designers, lawyers. We need people who can look at a system and work out what it is really doing, and people who want to help build the tools we support.",
    cta: "Get involved",
    subject: "I want to help",
  },
] as const;

// TODO(launch): confirm these details with Maecenata before going live.
export const maecenata = {
  rows: [
    { term: "Account holder", value: "Maecenata Stiftung" },
    { term: "Bank", value: "Bankhaus Loebbecke" },
    { term: "IBAN", value: "DE89 1003 0500 1061 0007 01", copy: true },
    { term: "BIC", value: "LOEBDEBBXXX" },
  ],
  reference: "Tech For Social Justice, Belgium",
  largeGiftEmail: "givingeurope@maecenata.eu",
} as const;
