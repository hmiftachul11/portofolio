/**
 * All site content lives here. Edit this file to make the portfolio yours.
 * Anything marked TODO is placeholder text.
 */
/** Adds the GitHub Pages subfolder to files served from /public. */
export const asset = (path: string) =>
  path.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}` : path;

export const site = {
  // Set NEXT_PUBLIC_SITE_URL once you have a domain; used for Open Graph URLs.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  name: "Miftachul", // TODO: full name
  handle: "hmiftachul11",
  role: "Portfolio", // TODO: e.g. "Frontend Developer"
  description:
    "Personal portfolio: education, career, publications and selected case studies.",
  email: "hello@example.com", // TODO: public contact address
  resume: "", // TODO: put a PDF in /public and set e.g. "/resume.pdf"
};

export type SocialId =
  | "dribbble" | "behance" | "github" | "facebook" | "x"
  | "linkedin" | "instagram" | "youtube" | "scholar";

/** Leave `href` empty to show the icon without a link. */
export const socials: { id: SocialId; label: string; href: string }[] = [
  { id: "dribbble", label: "Dribbble", href: "" },
  { id: "behance", label: "Behance", href: "" },
  { id: "github", label: "GitHub", href: "https://github.com/hmiftachul11" },
  { id: "facebook", label: "Facebook", href: "" },
  { id: "x", label: "X", href: "" },
  { id: "linkedin", label: "LinkedIn", href: "" },
  { id: "instagram", label: "Instagram", href: "" },
  { id: "youtube", label: "YouTube", href: "" },
  { id: "scholar", label: "Google Scholar", href: "" },
];

export type CardId = "education" | "career" | "publication" | "case-study" | "about";

export const cards: { id: CardId; title: string; no: string; color: string }[] = [
  { id: "education", title: "Education", no: "01", color: "#5c8bd7" },
  { id: "career", title: "Career", no: "02", color: "#d1757d" },
  { id: "publication", title: "Publication", no: "03", color: "#c087ea" },
  { id: "case-study", title: "Case Study", no: "04", color: "#79dc75" },
  { id: "about", title: "About", no: "05", color: "#e5c442" },
];

export const home = {
  title: "I build where ideas meet technology.",
  lead: "I turn ideas into useful digital products, and keep learning how people and technology work together.",
};

export const education = {
  title: ["The Groundwork", "Behind My Craft"],
  lead: "The places and subjects that shaped how I think, learn and build things today.",
  // TODO: real years, levels and majors
  timeline: [
    { year: "Year", level: "Junior High", field: "School Name" },
    { year: "Year", level: "Senior High", field: "Your Major" },
    { year: "Year", level: "Bachelor’s", field: "Your Field of Study" },
    { year: "Year", level: "Next", field: "Still Learning" },
  ],
};

export const career = {
  title: "Making complicated things feel simple.",
  lead: "A short introduction to your experience goes here: the teams you have worked with, the problems you like to solve, and what you care about when building.", // TODO
  companies: ["Company One", "Company Two", "Company Three", "Company Four"], // TODO
  portfolio: { eyebrow: "View", label: "GitHub Profile", href: "https://github.com/hmiftachul11" },
  youtubeId: "", // TODO: optional video; shows a play button when set
};

export const publication = {
  title: "From finding answers to asking questions.",
  lead: "Writing helps me think. This is where papers, articles and longer notes will live as they are published.",
  // TODO: real publications. Leave `href` empty for "Coming soon".
  items: [
    { venue: "Conference or Journal, Year", title: "Title of your first paper or article goes here", href: "", color: "#5c8bd7", tag: "Paper" },
    { venue: "Magazine   |   Section", title: "Title of a second piece, long enough to wrap over a couple of lines in this column", href: "", color: "#c087ea", tag: "Article" },
    { venue: "A longer project", title: "Title of a book or series", href: "", color: "#000000", tag: "Book" },
  ],
};

export const about = {
  title: ["Always curious,", "still learning."],
  lead: "I enjoy taking things apart to see how they work, then putting them back together in a way that is easier for people to use.",
  interestsLabel: "Things I’m currently into",
  interests: ["Web Development", "Product Design", "AI Tools", "Reading & Writing", "Travel", "Health & Wellbeing"], // TODO
  photo: "", // TODO: put a portrait in /public and set e.g. "/portrait.jpg"
  greeting: "Halo!",
};

/** Sample project: fictional product and numbers, replace with your own. */
export const caseStudy = {
  eyebrow: "Case Study 01 (sample)",
  title: "Designing an Operations Dashboard for a Delivery Team",
  lead: "A sample layout for a project story: what the product does, who it is for and what you were responsible for.",
  tags: ["User Experience", "User Interface", "Web Application"],
  chapters: [
    {
      title: "Describe your role here, and how many separate workflows became one clear system.",
      label: "Modules in this project",
      tags: ["User Management", "Invoices", "Promotions", "Companies", "Regions", "Subscriptions"],
    },
    {
      title: "Explain the customer-facing side: which decisions it makes easier, and how.",
      label: "Add the core capabilities, integrations and constraints that shaped the work.",
      tags: [],
    },
    {
      title: "Close with the outcome and what you learned.",
      label: "Flows in this project",
      tags: ["Dashboard", "Cost Estimate", "Trip Planner", "Simulation"],
    },
  ],
  next: "Next Case Study",
};

export const nav = [
  { href: "/", label: "Home" },
  ...cards.map((c) => ({ href: `/${c.id}`, label: c.title })),
];
