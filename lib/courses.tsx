import React from "react";

/** A module inside the single full-stack program (not a separate course). */
export type Module = {
  no: string;
  title: string;
  body: string;
  learn: string[];
  icon: React.ReactNode;
};

export const modules: Module[] = [
  {
    no: "01",
    title: "Full-Stack Web — MERN",
    body: "Build complete web apps with MongoDB, Express, React and Node — the industry-favourite JavaScript stack.",
    learn: ["React & hooks, routing, state", "Node / Express REST APIs", "MongoDB, auth & JWT", "A real deployed app"],
    icon: (
      <>
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    no: "02",
    title: "Full-Stack Web — MEAN",
    body: "The Angular route to full-stack: MongoDB, Express, Angular and Node — typed, structured and enterprise-friendly.",
    learn: ["Angular components & services", "TypeScript & RxJS basics", "Express APIs + MongoDB", "End-to-end MEAN build"],
    icon: (
      <>
        <path d="M12 3 4 6l1.2 10L12 21l6.8-5L20 6 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8.5 15 12 7l3.5 8M9.6 13h4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    no: "03",
    title: "Mobile Apps — React Native",
    body: "Ship real iOS & Android apps from one codebase — navigation, native modules, and store publishing.",
    learn: ["React Native & Expo", "Navigation & native APIs", "Offline, push & storage", "Publish to the app stores"],
    icon: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M11 18h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  {
    no: "04",
    title: "Generative AI with Node",
    body: "Add real AI to your apps — chatbots, copilots and RAG — using Node and modern LLM APIs, from prompt to product.",
    learn: ["LLM APIs & prompt design", "Embeddings & RAG search", "Build a working AI copilot", "Ship AI features safely"],
    icon: (
      <>
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </>
    ),
  },
  {
    no: "05",
    title: "AWS Deployment & CI/CD",
    body: "Take any app live and keep it live — containers, cloud servers and automated pipelines that deploy on every push.",
    learn: ["Docker & containers", "Deploy to AWS (EC2 · S3)", "CI/CD with GitHub Actions", "Zero-downtime releases"],
    icon: (
      <>
        <path d="M7 18a5 5 0 0 1-1-9.9A7 7 0 0 1 19.5 9 4.5 4.5 0 0 1 18 18H7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M9 21h6M9.5 14.5 12 12l2.5 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    no: "06",
    title: "Git & GitHub",
    body: "The version-control every engineer needs — branches, merges, pull requests and clean collaboration workflows.",
    learn: ["Git basics & branching", "Merges & conflict fixing", "Pull requests & reviews", "Team GitHub workflow"],
    icon: (
      <>
        <circle cx="6" cy="6" r="2.4" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="6" cy="18" r="2.4" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="18" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6 8.4v7.2M18 10.4c0 3-2 4-5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
];

/** The single program's roadmap — each module is a stage (with its week window). */
export type RoadmapStage = { title: string; window: string; items: string[] };

export const roadmap: RoadmapStage[] = [
  { title: "Foundations — Git, JavaScript & the web", window: "Weeks 1–2", items: ["Git & GitHub workflow", "Modern JavaScript (ES6+)", "How the web & HTTP work", "Dev environment setup"] },
  { title: "Frontend — React & Angular", window: "Weeks 3–8", items: ["React, hooks & routing", "Angular, TypeScript & RxJS", "State, forms & API calls", "Responsive, accessible UI"] },
  { title: "Backend — Node, Express & MongoDB", window: "Weeks 9–13", items: ["REST APIs with Express", "MongoDB & Mongoose", "Auth with JWT", "Validation & error handling"] },
  { title: "Mobile — React Native", window: "Weeks 14–17", items: ["React Native & Expo", "Navigation & native APIs", "Offline & push", "Publish to the stores"] },
  { title: "Generative AI with Node", window: "Weeks 18–20", items: ["LLM APIs & prompts", "Embeddings & RAG", "Build an AI copilot", "Ship AI safely"] },
  { title: "Cloud, CI/CD & capstone", window: "Weeks 21–24", items: ["Docker & containers", "Deploy to AWS", "CI/CD with GitHub Actions", "Capstone build & deploy"] },
  { title: "Internship — real-world projects", window: "After classes", items: ["Live client-style projects", "Code reviews & agile workflow", "Build your portfolio", "Interview & career prep"] },
];

/**
 * Detailed week-by-week plan for the class phase (24 weeks, as in the 6-month
 * Career Pro plan). Accelerate covers the same core in an intensive 16 weeks.
 */
export type WeekBlock = {
  phase: string;
  range: string;
  weeks: { week: string; title: string; topics: string[] }[];
};

export const weeklyPlan: WeekBlock[] = [
  {
    phase: "Foundations",
    range: "Weeks 1–2",
    weeks: [
      { week: "Week 1", title: "Setup, Git & GitHub", topics: ["Dev environment & command line", "Git basics: commit, branch, merge", "GitHub: repos, pull requests, reviews"] },
      { week: "Week 2", title: "JavaScript foundations", topics: ["Variables, functions, arrays & objects", "ES6+: modules, destructuring, arrow fns", "Async/await, fetch & the DOM"] },
    ],
  },
  {
    phase: "Frontend — React & Angular",
    range: "Weeks 3–8",
    weeks: [
      { week: "Week 3", title: "React fundamentals", topics: ["JSX, components & props", "Rendering lists & conditionals", "Component thinking"] },
      { week: "Week 4", title: "React state & hooks", topics: ["useState & useEffect", "Events & forms", "Lifting state up"] },
      { week: "Week 5", title: "React routing & data", topics: ["React Router", "Fetching & displaying API data", "Loading & error states"] },
      { week: "Week 6", title: "TypeScript & Angular intro", topics: ["TypeScript types & interfaces", "Angular CLI & components", "Templates & data binding"] },
      { week: "Week 7", title: "Angular services & DI", topics: ["Services & dependency injection", "HttpClient & API calls", "Routing & modules"] },
      { week: "Week 8", title: "RxJS & reactive forms", topics: ["Observables & operators", "Reactive & template forms", "Frontend mini-project"] },
    ],
  },
  {
    phase: "Backend — Node, Express & MongoDB",
    range: "Weeks 9–13",
    weeks: [
      { week: "Week 9", title: "Node.js & npm", topics: ["Node runtime & modules", "npm ecosystem", "Building a basic server"] },
      { week: "Week 10", title: "Express REST APIs", topics: ["Routing & controllers", "Middleware", "Request validation"] },
      { week: "Week 11", title: "MongoDB & Mongoose", topics: ["Schemas & models", "CRUD operations", "Relationships & queries"] },
      { week: "Week 12", title: "Auth & security", topics: ["JWT authentication", "Password hashing", "Protected routes & roles"] },
      { week: "Week 13", title: "Full-stack integration", topics: ["Connect frontend to your API", "Environment config & secrets", "Error handling end to end"] },
    ],
  },
  {
    phase: "Mobile — React Native",
    range: "Weeks 14–17",
    weeks: [
      { week: "Week 14", title: "React Native & Expo", topics: ["Setup & dev workflow", "Core components & styling", "Lists & touch handling"] },
      { week: "Week 15", title: "Navigation & state", topics: ["Stack & tab navigation", "Passing params", "App state patterns"] },
      { week: "Week 16", title: "Device features", topics: ["Local storage & offline", "Camera, location & native APIs", "Push notifications"] },
      { week: "Week 17", title: "Build & publish", topics: ["Icons, splash & theming", "Performance & testing", "Publish to App Store & Play"] },
    ],
  },
  {
    phase: "Generative AI with Node",
    range: "Weeks 18–20",
    weeks: [
      { week: "Week 18", title: "LLM APIs & prompts", topics: ["Calling LLMs from Node", "Prompt design & structured output", "Streaming responses"] },
      { week: "Week 19", title: "Embeddings & RAG", topics: ["Embeddings & semantic search", "Vector databases", "Retrieval-augmented pipeline"] },
      { week: "Week 20", title: "Build an AI copilot", topics: ["Tool / function calling", "Conversation memory", "Guardrails & safety"] },
    ],
  },
  {
    phase: "Cloud, CI/CD & capstone",
    range: "Weeks 21–24",
    weeks: [
      { week: "Week 21", title: "Docker & containers", topics: ["Images & Dockerfiles", "Docker Compose", "Env & volumes"] },
      { week: "Week 22", title: "Deploy to AWS", topics: ["EC2 & S3", "Nginx & HTTPS", "Logs & monitoring"] },
      { week: "Week 23", title: "CI/CD automation", topics: ["GitHub Actions workflows", "Build, test & deploy on push", "Secrets & rollbacks"] },
      { week: "Week 24", title: "Capstone & portfolio", topics: ["Build & deploy your capstone", "Code review", "Portfolio & CV polish"] },
    ],
  },
];

/** Internship phase — differs by plan. */
export const internshipPlan = {
  accelerate: { label: "Accelerate internship", range: "2 months", note: "Weeks 25–32 · one real-world project + portfolio" },
  careerPro: { label: "Career Pro internship", range: "6 months", note: "Weeks 25–48 · multiple projects, agile workflow & interview prep" },
};

/** Only two enrolment plans — everything is one package. */
export type Plan = {
  id: string;
  name: string;
  label: string; // stored on the student record
  classMonths: number;
  internMonths: number;
  duration: string;
  tagline: string;
  perks: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "accelerate",
    name: "Accelerate",
    label: "4 months class + 2 months internship",
    classMonths: 4,
    internMonths: 2,
    duration: "6 months total",
    tagline: "Get job-ready fast — intensive classes plus a real internship.",
    perks: [
      "4 months live, mentor-led classes",
      "2 months hands-on internship",
      "The complete full-stack curriculum",
      "Portfolio-ready capstone project",
    ],
  },
  {
    id: "career-pro",
    name: "Career Pro",
    label: "6 months class + 6 months internship",
    classMonths: 6,
    internMonths: 6,
    duration: "12 months total",
    tagline: "Go deep — extended training with a full 6-month internship.",
    perks: [
      "6 months live, mentor-led classes",
      "6 months real-world internship",
      "Full curriculum + deeper practice",
      "Multiple projects & interview prep",
    ],
    featured: true,
  },
];

export function getPlan(id: string): Plan | undefined {
  return plans.find((p) => p.id === id);
}
