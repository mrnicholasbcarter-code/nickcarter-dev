export const site = {
  name: "Nicholas Carter",
  shortName: "NC",
  title: "Senior software engineer · Full stack, data & AI",
  location: "Sarasota, Florida",
  availability: "Available for contract work and senior/staff engineering roles",
  email: "nick@nickcarter.dev",
  url: "https://nickcarter.dev",
  summary:
    "I’m Nicholas Carter, a software engineer with more than 15 years across web, mobile, and backend development. I led one of 19 Scrum teams on Deloitte’s Symphony audit platform, built the whole front end of Blue Cross Blue Shield of Michigan’s member app, and built most of VF Corporation’s mobile point-of-sale software before rolling it out in Switzerland. Today I build infrastructure for AI coding agents, run my own inference servers, and ship API integrations and full-stack applications.",
  resumeSummary:
    "Senior software engineer with more than 15 years of experience building production systems for Deloitte, GM/OnStar, Blue Cross Blue Shield of Michigan, Sysco, and VF Corporation. Creator of Verdict, an open-source control plane that governs which AI models coding agents may use, verifies their work, and records every decision. Current work covers LLM APIs, Model Context Protocol (MCP), model evaluation, and two self-hosted inference servers, alongside React and TypeScript front ends and Python and .NET services.",
  links: {
    github: "https://github.com/mrnicholasbcarter-code",
    linkedin: "https://www.linkedin.com/in/nicholas-carter-dev",
    upwork: "https://www.upwork.com/freelancers/~01aa0036f6c4dd8a21",
  },
} as const;

export type Project = {
  name: string;
  eyebrow: string;
  blurb: string;
  proof: string;
  href: string;
  docsHref?: string;
  caseStudyHref?: string;
  tags: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Verdict",
    eyebrow: "Autonomous development control plane",
    blurb:
      "A goal goes in; a verified, independently reviewed, receipted change comes out. Verdict plans a DAG, admits models, runs parallel workers with same-node failover, verifies ownership and checks, runs an independent review, then writes a tamper-evident receipt.",
    proof:
      "Version 1.0.0 is on PyPI and in active development. The credential-free demo injects worker faults, reroutes to another model, and ends in a verified receipt. It uses fixtures, not live providers.",
    href: "https://github.com/mrnicholasbcarter-code/verdict-core",
    docsHref: "/docs/verdict",
    caseStudyHref:
      "https://github.com/mrnicholasbcarter-code/verdict-core/blob/main/docs/portfolio/VERDICT_PROOF_CASE_STUDY.md",
    tags: ["Python", "MCP", "control plane", "receipts", "failover"],
    featured: true,
  },
  {
    name: "Prediction Market SDK",
    eyebrow: "Keeping market data in sync",
    blurb:
      "Market feeds need more than an open connection. I built typed Kalshi API workflows, reusable order-book state, and WebSocket subscription and reconnect handling so applications can work with the data instead of rebuilding the plumbing.",
    proof:
      "Kalshi signing, order workflows, and market-data handling are tested. Polymarket signing and live-order safeguards are still limited.",
    href: "https://github.com/mrnicholasbcarter-code/prediction-market-sdk",
    tags: ["Python", "AsyncIO", "WebSockets", "msgspec"],
  },
  {
    name: "Verdict Risk",
    eyebrow: "Checking risk before action",
    blurb:
      "Risk rules should be testable without placing a trade. This library separates drawdown, position, exposure, and sizing checks from storage and network calls, keeping each decision deterministic.",
    proof:
      "Property-based tests exercise the risk rules. This is a library of checks, not a trading system.",
    href: "https://github.com/mrnicholasbcarter-code/verdict-risk",
    tags: ["Python", "risk gates", "Hypothesis", "OpenTelemetry"],
  },
  {
    name: "verdict-node",
    eyebrow: "Request checks for Node.js apps",
    blurb:
      "A TypeScript adapter for applying request checks in Express and Next.js. It moves checks to the outgoing HTTP boundary, rather than asking every caller to implement them separately.",
    proof:
      "Published as an alpha. The shared Python/TypeScript request contract is still being aligned; end-to-end enforcement is not complete.",
    href: "https://github.com/mrnicholasbcarter-code/verdict-node",
    tags: ["TypeScript", "Express", "Next.js", "Zod"],
  },
];

export const skillGroups = [
  {
    name: "AI & data engineering",
    skills: ["LLM APIs & AI agents", "Model Context Protocol (MCP)", "Model evaluation & governance", "Self-hosted inference", "Python & SQL", "PostgreSQL & Redis", "Data pipelines & replay", "LightGBM & feature engineering"],
  },
  {
    name: "Backend & APIs",
    skills: ["C#, .NET & ASP.NET Core", "Microservices & domain-driven design", "SQL Server & Entity Framework", "Node.js, Express & Koa", "FastAPI & AsyncIO", "REST & GraphQL", "WebSockets", "Typed contracts & integrations"],
  },
  {
    name: "Full-stack & mobile",
    skills: ["JavaScript & TypeScript", "React, Next.js & React Native", "Angular (1 through 17)", "HTML & CSS", "Mobile app development", "Responsive UI & WCAG", "Jest & Cypress", "CMS & e-commerce"],
  },
  {
    name: "Platform & leadership",
    skills: ["AWS, Azure & GCP", "Docker", "CI/CD, Jenkins & SonarQube gates", "Solution architecture", "Technical leadership", "Code review & mentoring", "Client & stakeholder collaboration", "Agile delivery & release support"],
  },
] as const;

export const services = [
  {
    title: "API and integration fixes",
    copy: "Webhooks, auth, retries, rate limits, and data that doesn’t sync. I reproduce the failure, fix it, and leave a test that fails before and passes after.",
  },
  {
    title: "Full-stack maintenance",
    copy: "React, Angular, TypeScript/Node, Python/FastAPI, C#/.NET, and PostgreSQL. I rank open issues by user impact and ship small, reviewed changes.",
  },
  {
    title: "AI workflow reliability",
    copy: "Agents that stall on tool calls, provider fallback, approval steps, and cost control. I replay failed runs to find whether the prompt, the tools, or the provider is at fault.",
  },
] as const;

export const engineeringPrinciples = [
  {
    title: "Work through the requirements",
    copy: "Consulting taught me to turn business requirements into implementation plans with clients, product, UX, and QA. The work starts with understanding the workflow—not picking a framework.",
  },
  {
    title: "Stay involved through release",
    copy: "At Bankers Surety, I built the platform end to end, from C# services and Angular interfaces to integrations and build pipelines, and led the client relationship. I’m comfortable following a feature across those boundaries and into release support.",
  },
  {
    title: "Help the team carry it forward",
    copy: "At Mad Mobile, I combined hands-on development with code review, mentoring, and delivery coordination. I care about software the team can understand and maintain after the first release.",
  },
] as const;

export const resumeVariants = [
  { slug: "general", label: "General", focus: "More than 15 years across automotive, healthcare, retail, enterprise consulting, technical leadership, and AI infrastructure" },
  { slug: "data-ai", label: "Data & AI", focus: "LLM APIs, MCP, model evaluation and governance, self-hosted inference, Python, SQL, and real-time pipelines" },
  { slug: "full-stack", label: "Full Stack", focus: "React, Angular, Node.js, C#, accessible web and mobile experiences, and end-to-end delivery" },
] as const;

export const careerSummary =
  "My career started with CMS, e-commerce, and interactive web applications. Since then, I’ve built a county snowplow map that won a national award and worked on GM’s in-car apps, healthcare member products, retail point-of-sale systems, and enterprise audit software. I’ve been a hands-on developer, a team lead, and a consultant working directly with clients. The common thread is connecting the user experience to the services and delivery work behind it. My current work on AI agents, model evaluation, and self-hosted inference builds on that foundation.";

export type CareerEntry = {
  company: string;
  role: string;
  period: string;
  location: string;
  /** How many highlights, from the top, the role-specific resumes and their PDFs show. The /resume page shows all of them. */
  printed: number;
  summary: string;
  highlights: string[];
};

export const careerExperience: CareerEntry[] = [
  {
    company: "Verdict",
    role: "Independent Software Engineer",
    period: "Dec 2023 – Present",
    location: "Remote",
    printed: 5,
    summary: "Building Verdict, an open-source Python and MCP control plane that decides which models AI coding agents may use. Also running self-hosted AI inference, and built Angular 17 front ends on client contracts (2024–2025).",
    highlights: [
      "Model governance: Verdict checks live health, account, and quota data before a model can run, and records a reason for every model it excludes.",
      "Agent orchestration: Verdict splits a goal into tasks, runs coding agents in parallel, and reassigns work to another approved model after a rate limit, timeout, or failed test. A separate reviewer must approve the result before a tamper-evident receipt is written.",
      "LLM APIs and evaluation: Routed every model call through an OpenAI-compatible gateway, and built the tool-use checks models must pass before approval, plus benchmarks against a baseline.",
      "Self-hosted inference: Operates two private AI inference servers.",
      "Data and ML platform: Built a paper-first trading platform with real-time market data, PostgreSQL and Redis, LightGBM training, FastAPI inference, and React and terminal dashboards.",
      "Developer tools: Verdict also serves as a model endpoint for tools such as Claude Code, Codex, and Cursor, with CLI and API workflows for routing, simulation, benchmarking, and health checks.",
      "Prediction-market SDK: Developed an open-source Python library for market data, with typed Kalshi API workflows and WebSocket connections that recover automatically.",
      "Quality: Maintains automated tests, typing, linting, security scans, and cross-language contract checks across repositories.",
      "Client work (2024–2025): Delivered Angular 17 front ends using signals, standalone components, typed reactive forms, and Angular Material, with Jest and Cypress tests.",
    ],
  },
  {
    company: "AgileThought",
    role: "Senior Full Stack Web Developer / Senior Consultant",
    period: "Jan 2018 – Nov 2023",
    location: "Tampa / St. Petersburg, FL",
    printed: 5,
    summary: "Led one of 19 Scrum teams on Symphony, the project behind Deloitte’s award-winning Omnia audit platform. Also delivered an insurance bond platform for Bankers Surety end to end in about four months.",
    highlights: [
      "Machine learning module: Owned React development for Our Plan, which derives audit controls by industry, and contributed to its C# backend, database, and DevOps.",
      "Bankers Surety: Built every layer, including C# services, Entity Framework, the Angular interface, integrations, Azure, and CI/CD pipelines. Led the client relationship.",
      "Component library: Owned Symphony’s React component library through three major versions of the Azure-based platform.",
      "Microservices and Azure: Built ASP.NET Core services using domain-driven design, NHibernate, Dapper, and SQL Server. Ran background processing on Azure Functions and WebJobs, connected services through Service Bus and Storage queues, and traced production issues in Application Insights.",
      "Leadership: Reviewed code, mentored developers, and received perfect annual performance reviews.",
      "Audit data: Contributed to the services that let audit teams collaborate, share and copy engagement data, and carry it forward between audits, including the move from version 3 to version 4.",
      "Legacy migration: Mapped existing endpoint contracts into C# and SQL, derived types from the endpoints, and generated a matching test for each, writing failing tests before the implementation.",
      "Internal tools: Built a React and Next.js application with multi-factor authentication.",
    ],
  },
  {
    company: "Mad Mobile",
    role: "Senior Software Developer, Team Lead",
    period: "Jul 2016 – Jan 2018",
    location: "Tampa, FL",
    printed: 4,
    summary: "Led teams of up to 10 developers delivering mobile software for VF Corporation, Sysco, and other clients. Became one of the company’s leads within about two months of joining.",
    highlights: [
      "VF Corporation: Built most of the Concierge mobile point-of-sale software for European brands including The North Face, Timberland, and Vans. Deployed it and ran the rollout on site in Stabio, Switzerland.",
      "Sysco apps: Owned MySysco Inventory from development through deployment. Senior developer on MySysco Order, the app restaurants used to place and track orders, released on the app stores.",
      "Conversational ordering: Built a chatbot that takes customer orders in conversation and presented it to a Sysco vice president.",
      "Recognition: Developer of the Month more than ten times, including three consecutive months.",
      "Technologies: Node.js, Koa, GraphQL, React, React Native, and AWS with Terraform.",
    ],
  },
  {
    company: "Blue Cross Blue Shield of Michigan",
    role: "Senior Web Designer / Developer",
    period: "Oct 2013 – Jul 2016",
    location: "Detroit, MI",
    printed: 4,
    summary: "Lead and sole front-end developer, responsible for all front-end and mobile work across the company: the member mobile app, member website, retail site, agent portal, internal support app, CMS, and the component library behind them.",
    highlights: [
      "Member mobile app: Built the whole front end of the BCBSM app, including digital ID cards, claims, and doctor search. Released on the App Store and Google Play in May 2016 and still live, with more than 500,000 Google Play downloads.",
      "Architecture: Co-designed a way to encode plan information into a UUID and decode it consistently across Member Portal R2. Replaced a far more complex design and saved about six months of rework.",
      "Accumulators: Sole developer of deductible and out-of-pocket tracking for the member mobile site and app, working with the product owner.",
      "Accessibility: Built to WCAG standards and began an organization-wide rollout of screen reader support, ARIA, and tab order to meet Affordable Care Act accessibility rules.",
      "Recognition: 1% Award, approved by three vice presidents, for work across five concurrent projects. Individual Contribution Award for Member Portal R2, and a Team Project Award.",
      "Website awards: The public and Medicare websites won three WebAwards in 2014 and 2015, a 2015 ClearMark Award, and two Digital Health Awards.",
      "Component library: Built the library and responsive interfaces in Backbone.js, jQuery, and Adobe CQ.",
      "Deployments: Handled every deployment for Corporate Marketing and Customer Experience, and contributed to DevOps and core backend services.",
    ],
  },
  {
    company: "Compuware",
    role: "Senior Software Developer",
    period: "Mar 2013 – Jul 2013",
    location: "Detroit, MI (Contract)",
    printed: 3,
    summary: "Developed in-vehicle infotainment software for GM/OnStar, working with one of OnStar’s original architects, on the Panasonic head unit behind Chevrolet MyLink and the Bosch unit behind Cadillac CUE.",
    highlights: [
      "SDK: Contributed substantially to the SDK that let outside developers build apps for GM head units. More than 1,800 developers had signed up by May 2013.",
      "In-car apps and interface: Built three infotainment apps, assisted with the weather app, and worked on the in-car app store. Wrote the themes for each GM brand, the rotary controller interface, and part of the code that resized text for translated screens.",
      "Platform security: Member of the team that wrote a custom WebKit-based browser to run the apps, which kept critical vehicle data and connections away from the SDK and every other layer.",
      "Remote development: Built a WebSocket connection to the head units that allowed wireless development outside the Faraday cage lab, and contributed to the emulator that later replaced it.",
      "APIs and deployment: Responsible for the APIs and for deployments direct to GM’s factories. Supported QA, release tooling, and cross-platform troubleshooting.",
      "Technologies: AngularJS, Node.js, HTML5, WebSockets, and SOAP services.",
    ],
  },
  {
    company: "Wayne County, Michigan",
    role: "Front-End Developer / Applications Analyst",
    period: "Dec 2010 – Aug 2012",
    location: "Detroit, MI",
    printed: 2,
    summary: "Built Wayne County Compass, the public map that shows residents where the county’s snowplows are and which roads have been cleared.",
    highlights: [
      "Live data: Combined 149 plow and salt trucks, video from 18 of them, state traffic cameras, traffic flow, and weather radar on one map, with truck data refreshing every 10 seconds.",
      "Recognition: Compass won the 2013 National Association of Counties Achievement Award, Best in Category for Transportation, and was covered at launch by CBS Detroit, Government Technology, and Government Fleet.",
      "Web development: Built responsive web applications, improved accessibility and cross-browser support, and reduced page load times.",
    ],
  },
  {
    company: "Motor City Interactive",
    role: "Interactive Engineer",
    period: "2008 – 2009",
    location: "Brighton, MI",
    printed: 0,
    summary: "Converted Photoshop designs into static websites at a pace of about one site per day for local businesses, including plastic surgeons and auto dealers.",
    highlights: [],
  },
  {
    company: "Enlighten",
    role: "Back-End and Front-End Developer (Contract)",
    period: "2008",
    location: "Ann Arbor, MI",
    printed: 0,
    summary: "Worked on the Hunter Douglas website and iMagine Design Center, an interactive application that let shoppers preview window treatments in a room. The work later won a 2009 WebAward and a 2010 OMMA Award.",
    highlights: [],
  },
  {
    company: "Summit Sports",
    role: "Back-End and Front-End Developer",
    period: "2004 – 2006",
    location: "Michigan",
    printed: 0,
    summary: "Responsible for six online stores built on X-Cart, including skis.com, for a Michigan ski and sporting goods retailer, on a PHP, MySQL, and Apache stack.",
    highlights: [
      "Inventory automation: Worked with Colin Kroll, a mentor who later co-founded Vine and HQ Trivia, to build a one-deal-at-a-time sales engine. It picked an overstocked item, discounted it, sold it until stock ran out, and moved to the next automatically.",
    ],
  },
];

export type Award = {
  name: string;
  /** Empty when the year isn't confirmed. */
  year: string;
  issuer: string;
  note: string;
  featured: boolean;
};

// Awards won by an employer or client say so; the rest were given to Nicholas.
export const awards: Award[] = [
  { name: "NACo Achievement Award, Best in Category", year: "2013", issuer: "National Association of Counties", note: "Awarded to Wayne County in the Transportation category for Compass, the public snowplow-tracking map. Role: developer of the application.", featured: true },
  { name: "International Innovation Award", year: "2022", issuer: "Enterprise Asia", note: "Awarded to Deloitte for Omnia, its cloud-based audit platform. Role: led one of 19 Scrum teams through AgileThought.", featured: true },
  { name: "Individual Contribution Award", year: "", issuer: "Blue Cross Blue Shield of Michigan", note: "For Member Portal R2, including an architecture change that saved about six months of rework.", featured: true },
  { name: "1% Award", year: "", issuer: "Blue Cross Blue Shield of Michigan", note: "One-time internal award, approved by three vice presidents, for work across five concurrent projects.", featured: true },
  { name: "Team Project Award", year: "", issuer: "Blue Cross Blue Shield of Michigan", note: "Internal award recognizing a team project.", featured: false },
  { name: "Developer of the Month, more than ten times", year: "2016 – 2018", issuer: "Mad Mobile", note: "Includes three consecutive months.", featured: false },
  { name: "WebAwards: public website (2014, 2015) and Medicare website (2015)", year: "2014 – 2015", issuer: "Web Marketing Association", note: "Awarded to Blue Cross Blue Shield of Michigan. Role: lead front-end developer.", featured: false },
  { name: "ClearMark Award: Medicare website", year: "2015", issuer: "Center for Plain Language", note: "Awarded to Blue Cross Blue Shield of Michigan. Role: lead front-end developer.", featured: false },
  { name: "Digital Health Awards, silver (2015) and bronze (2016): Medicare website", year: "2015 – 2016", issuer: "Digital Health Awards", note: "Awarded to Blue Cross Blue Shield of Michigan. Role: lead front-end developer.", featured: false },
];

export const education = {
  qualification: "High School Diploma, General Studies",
  school: "Lakeland High School, White Lake, MI",
  year: "2005",
} as const;

export const clientNames = ["GM / OnStar", "Deloitte Symphony", "Blue Cross Blue Shield of Michigan", "VF Corporation", "Sysco"] as const;

export const heroStats = [
  { value: "15+", label: "years across web, mobile, and backend development" },
  { value: "19", label: "Deloitte Symphony teams; I led one" },
  { value: "500K+", label: "Google Play downloads of the Blue Cross member app; I built its whole front end" },
] as const;

export const featuredWork = [
  {
    client: "GM / OnStar",
    context: "Automotive · Compuware",
    summary: "Built three of GM’s in-car infotainment apps, worked on its app store, contributed substantially to the SDK that let outside developers build for the car, and wrote the brand themes and rotary-controller interface.",
    image: "/work/01-automotive-infotainment-dark.jpg",
    alt: "Illustration of an in-vehicle display running three apps on a platform SDK, driven by a rotary controller.",
  },
  {
    client: "Deloitte Symphony",
    context: "Enterprise audit · AgileThought",
    summary: "Led one of 19 Scrum teams on Symphony, the project behind Deloitte’s award-winning Omnia audit platform, and owned React development for Our Plan, the module that uses machine learning to derive audit controls by industry.",
    image: "/work/02-ml-audit-controls-dark.jpg",
    alt: "Illustration of an industry profile feeding a machine-learning model that suggests audit controls.",
  },
  {
    client: "VF Corporation",
    context: "Retail point of sale · Mad Mobile",
    summary: "Built most of VF Corporation’s Concierge mobile point-of-sale software for European brands including The North Face, Timberland, and Vans, then deployed it and ran the rollout on site in Stabio, Switzerland.",
    image: "/work/06-retail-mobile-pos-dark.jpg",
    alt: "Illustration of a handheld point-of-sale app connected to store services.",
  },
  {
    client: "Blue Cross Blue Shield of Michigan",
    context: "Healthcare",
    summary: "Lead and sole front-end developer across the member website, retail site, agent portal, internal support app, and CMS. Built the whole front end of the member mobile app, which has more than 500,000 Google Play downloads.",
    image: "/work/05-healthcare-member-agent-retail-dark.jpg",
    alt: "Illustration of member, agent, and retail products sharing core services and a DevOps pipeline.",
  },
] as const;

// Steps of Verdict's credential-free demo, as described in the Verdict project entry above.
export const verdictRun = [
  { step: "plan", text: "A goal goes in; Verdict plans a DAG of tasks" },
  { step: "admit", text: "Models are admitted for the work" },
  { step: "run", text: "Parallel workers start" },
  { step: "fault", text: "Injected worker fault → rerouted to another model on the same node", warn: true },
  { step: "verify", text: "Ownership and checks verified" },
  { step: "review", text: "Independent review runs" },
  { step: "receipt", text: "Tamper-evident receipt written", done: true },
] as const;

export const stackHighlights = ["React", "Angular", "TypeScript", "Node.js", "C#", "Python", "FastAPI", "PostgreSQL", "AWS, Azure & GCP", "LLM APIs", "MCP"] as const;
