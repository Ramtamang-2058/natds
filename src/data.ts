import type {
  ApproachPoint,
  CampaignVideo,
  EventItem,
  FAQItem,
  FeedbackItem,
  FieldNote,
  HeroMedia,
  NavLink,
  Sector,
  Service,
  TrainingProgram,
  TrainingPage,
} from "./types";

export type {
  ApproachPoint,
  CampaignVideo,
  EventItem,
  FAQItem,
  FeedbackItem,
  FieldNote,
  HeroMedia,
  NavLink,
  Sector,
  Service,
  TrainingProgram,
  TrainingPage,
};

/* ─────────────────────────────────────────────
   Brand constants
───────────────────────────────────────────── */
export const BRAND = {
  name: "NATDS",
  fullName: "Nepal AI & Tech Digital Solution",
  domain: "natds.safalai.com.np",
  url: "https://natds.safalai.com.np",
  whatsappNumber: "9779818488715",
  whatsappDisplay: "+977 981-8488715",
  email: "hello@natds.safalai.com.np",
  location: "Kathmandu, Nepal",
};

/** Build a wa.me link with a pre-filled message. */
export const waLink = (text: string, number: string = BRAND.whatsappNumber) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export const WHATSAPP_LINKS = {
  general: waLink("Hello NATDS! I'd like to talk about AI for my organisation."),
};

export const TRAINING_COPY = {
  heading: "AI training in Nepal, built around your work.",
  introduction: "Learn in Kathmandu, live online or through an in-house team workshop. Explore training for your role and discuss the format, dates and fees with NATDS.",
  directoryHeading: "Find training for your team",
  deliveryHeading: "Kathmandu, Pokhara and teams across Nepal",
  delivery: "NATDS is based in Kathmandu and offers live online training. Planning AI training for a team in Pokhara or elsewhere in Nepal? Share your location, group size and preferred dates on WhatsApp to discuss delivery and any on-site arrangements.",
  enquiry: "Discuss training on WhatsApp",
  preparationHeading: "Before your training",
  syllabusHeading: "Program outline",
  relatedHeading: "Explore other training",
  articleLabel: "Read the practical guide",
  proofHeading: "See our training work",
  proof: "See photos and engagement details from NATDS training with IME Group and Prakriti Resource Center.",
  fees: "Contact NATDS for current dates, fees, group size and tool requirements. Custom workshop scope is agreed with your team before booking.",
};

/** Published as static HTML at build time; keep page copy here. */
export const TRAINING_PAGES: TrainingPage[] = [
  {
    slug: "ai-for-managers-nepal",
    title: "AI for Managers in Nepal",
    description: "Practical AI training for managers and executives in Nepal. Learn decision briefs, reporting, document workflows and responsible AI with NATDS.",
    audience: "Managers, executives, team leads and project managers",
    programId: "prog-managers",
    intro: "AI for Managers & Executives is an eight-session program, with two hours per session, for people who lead teams. Work on the reports, decisions and follow-ups that fill your week, and build a repeatable way to use AI with human review.",
    sections: [
      {title: "Turn reports into decision briefs", text: "Use a sample management report to identify the question, compare options and draft a one-page brief. Check every number and supporting source before sharing it. The goal is a clearer decision process, with responsibility staying with the manager."},
      {title: "AI for project management", text: "Practise turning meeting notes into action lists with owners and deadlines. Draft a project status update from an agreed task register, identify missing information and review risks against the project plan. AI suggestions need to be checked with the people doing the work."},
      {title: "Build a team workflow", text: "Create reusable prompts for recurring work, define which documents may be shared with a tool and agree when a colleague must review an output. Bring these together in a 30-day implementation roadmap for one manageable use case."},
    ],
    preparation: "Bring a laptop and a non-confidential example of a recurring management task. Remove staff, customer and commercially sensitive details from practice documents. Share your role and learning goals when asking about the next intake.",
    articleSlug: "ai-for-managers-nepal",
  },
  {
    slug: "ai-for-researchers-nepal",
    title: "AI for Researchers in Nepal",
    description: "Explore NATDS AI training for researchers in Nepal: literature review, synthesis, qualitative analysis and citation-aware academic writing.",
    audience: "Researchers, thesis writers, faculty and research teams",
    programId: "prog-researchers",
    intro: "The NATDS Researcher Program is a two-week intensive on AI-assisted research methods. It connects literature discovery, reading, analysis and writing while keeping source verification and the researcher's judgment central to the process.",
    sections: [
      {title: "Literature review with traceable sources", text: "Develop search terms from a research question, compare candidate papers and record inclusion decisions. Use AI to organise reading and suggest themes, then verify claims in the original papers. A generated reference is never a substitute for a source you have checked."},
      {title: "Qualitative and quantitative analysis", text: "Explore AI-assisted coding of de-identified text and explanations of analytical steps. Compare suggested themes against the underlying material, retain a record of decisions and check numerical results independently. Discuss data permissions before uploading any research material."},
      {title: "Academic writing and research integrity", text: "Use an evidence table to connect a draft argument to its sources. Practise revising for clarity without introducing unsupported claims, and record how AI was used. Follow your institution's requirements for disclosure, authorship and handling participant data."},
    ],
    preparation: "Bring a research question and a few papers you are permitted to use. Use public or de-identified practice data. Share your research stage so NATDS can discuss whether the program fits your work.",
    articleSlug: "ai-for-researchers-nepal",
  },
  {
    slug: "ai-training-teachers-nepal",
    title: "AI Training for Teachers in Nepal",
    description: "Discuss AI training for teachers, schools and colleges in Nepal: lesson planning, classroom materials, assessment rubrics and responsible AI use.",
    audience: "Teachers, lecturers, school leaders and education teams",
    intro: "Discuss a tailored AI workshop for your school, college or teaching team. Start with the curriculum and the everyday work of teaching: preparing lessons, adapting explanations and reviewing learning materials. Workshop scope and duration are agreed around your needs.",
    sections: [
      {title: "Lesson planning tied to learning outcomes", text: "Start with a curriculum objective and draft a lesson sequence, activity and checking question. Review the output for subject accuracy, age appropriateness and what is realistic in your classroom. Adapt explanations for different levels without changing the underlying learning goal."},
      {title: "Assessment and feedback", text: "Use a sample assignment to draft a rubric and compare it with your marking criteria. Explore feedback suggestions using fictional student work. Teachers retain responsibility for assessment, fairness and the final feedback given to learners."},
      {title: "Classroom AI literacy", text: "Discuss how to show students the difference between a fluent answer and a verified answer. Develop examples of checking sources, disclosing AI assistance and protecting personal information. Align classroom expectations with your school's existing policies."},
    ],
    preparation: "Share the subject, age group, number of teachers and one preparation task you want to improve. Bring a curriculum excerpt you may share; do not bring identifiable student records into public AI tools.",
  },
  {
    slug: "ai-training-ngo-ingo-nepal",
    title: "AI Training for NGOs and INGOs in Nepal",
    description: "AI training for NGO and INGO teams in Nepal: proposal drafting, donor reporting, monitoring and evaluation, and responsible use of project data.",
    audience: "NGO and INGO programme, M&E, communications and administration teams",
    intro: "Build AI practice around the documents development teams already produce: proposals, donor updates, field summaries and project reports. NATDS has delivered on-site training for Prakriti Resource Center. Discuss a workshop shaped around your team's reporting and programme needs.",
    sections: [
      {title: "Proposals and donor reporting", text: "Map a donor's reporting headings to an approved project summary. Draft an outline, identify missing evidence and revise a narrative in your organisation's voice. Keep budgets, indicators and outcome claims tied to records your team has verified."},
      {title: "Monitoring, evaluation and learning", text: "Practise organising de-identified survey responses, suggesting a coding framework and drafting a findings summary. Check themes against the original responses and separate observations from interpretation. Programme staff decide what the evidence can support."},
      {title: "Protect beneficiary and partner information", text: "Agree which material can be used with an AI tool, how it should be de-identified and who reviews outputs before circulation. Use public or fictional practice documents when sensitive field data cannot be shared. Include these decisions in a simple staff workflow."},
    ],
    preparation: "Share your team's roles, a reporting task and preferred workshop format. Use blank templates or approved public reports for practice. The existing NGO engagement starts with an on-site training format of one to three days; discuss the scope and availability for your team.",
  },
  {
    slug: "corporate-ai-training-nepal",
    title: "Corporate AI Training in Nepal",
    description: "Practical corporate AI training in Nepal for banking, insurance, hydropower, hospitality, retail and small businesses. Discuss a team workshop with NATDS.",
    audience: "Corporate teams, operations staff and small business owners",
    intro: "Start a team AI workshop with a specific workflow and an example your staff recognise. NATDS has trained the IME Group team and works with hydropower equipment suppliers in Nepal. The examples below are possible workshop topics to discuss, with scope agreed for your organisation.",
    sections: [
      {title: "AI training for banking and insurance", text: "Practise drafting customer explanations from approved policy text, summarising internal circulars and organising management reports. Use fictional customer cases for exercises. Staff must verify policy details and avoid placing customer, account or claims information into unapproved tools."},
      {title: "AI training for hydropower and energy", text: "Compare sample supplier quotations against a specification, draft a progress report from a log and explore document questions with page references. Engineers review technical interpretations and calculations; a generated summary cannot replace a safety or engineering decision."},
      {title: "AI training for hospitality", text: "Explore guest enquiry drafts based on a property's approved information, staff handover summaries and themes in public guest feedback. Review availability, prices and service details before responding. Use fictional guest records in training exercises."},
      {title: "AI training for retail and small businesses", text: "Work with a sample product list to draft descriptions, organise customer questions or explain a sales spreadsheet. Start with one repeated task and compare the reviewed result with the current process. Confirm stock, prices and calculations in the business's source records."},
      {title: "Project management and operations", text: "Turn sample meeting notes into a task register, draft a weekly update and identify gaps in a handover document. Agree who checks each output and measure the review time as well as the drafting time before expanding the workflow."},
    ],
    preparation: "Send your sector, team size, location and one recurring task. NATDS can discuss an in-house or live online format and the tools your organisation permits. Fees, timing and any automation work are scoped separately during the enquiry.",
    articleSlug: "ai-tools-for-business-kathmandu",
  },
];

/* ─────────────────────────────────────────────
   Navigation
───────────────────────────────────────────── */
export const NAV_LINKS: NavLink[] = [
  { id: "sectors", label: "Sectors" },
  { id: "services", label: "Services" },
  { id: "programs", label: "Programs" },
  { id: "work", label: "Work" },
  { id: "gallery", label: "Gallery", href: "/gallery/" },
  { id: "notes", label: "Notes" },
  { id: "verify", label: "Verify", href: "/verify/" },
  { id: "contact", label: "Contact" },
];

/* ─────────────────────────────────────────────
   Hero
───────────────────────────────────────────── */
export const HERO_MEDIA: HeroMedia = {
  poster: "/images/field-notes/ai-prompts-for-managers/junior-mobile-view.jpg",
  video: "/videos/campaign/executive-ai-brief.mp4",
  videoPoster: "/videos/campaign/executive-ai-brief-poster.jpg",
  videoActive: false,
};

/** Names shown in the "worked with" strip — real engagements only. */
export const CLIENTS: string[] = [
  "IME Group",
  "Prakriti Resource Center",
  "NIST Higher Education",
  "Hydropower suppliers",
];

/* ─────────────────────────────────────────────
   Sectors (interactive switcher)
───────────────────────────────────────────── */
export const SECTORS: Sector[] = [
  {
    id: "energy",
    name: "Hydropower & energy",
    headline: "Tenders, plant logs and supplier quotes, handled in hours.",
    summary:
      "Hydropower developers and equipment suppliers run on documents: BOQs, specs, O&M manuals, compliance filings. We build tools that read them, compare them and draft from them, so engineers spend their time on the plant.",
    useCases: [
      { title: "Tender and BOQ comparison", detail: "Line up supplier quotes against the spec sheet and flag gaps, price outliers and missing items." },
      { title: "Generation and outage reports", detail: "Turn daily logs and spreadsheets into the weekly report management actually reads." },
      { title: "Ask-the-manual assistant", detail: "O&M staff ask questions of turbine manuals and SOPs, and get answers with page references." },
      { title: "Compliance drafting", detail: "First drafts of EIA summaries, licence correspondence and progress reports from your own records." },
    ],
    proof: "Working with hydropower equipment suppliers in Nepal.",
    engagement: "Automation pilot, 4 to 6 weeks",
    waText: "Hi NATDS! I work in hydropower / energy and want to discuss AI for our documents and reporting.",
  },
  {
    id: "finance",
    name: "Banking & finance",
    headline: "Faster customer answers, cleaner internal reporting.",
    summary:
      "Banks, remittance and insurance teams deal with policy circulars, KYC paperwork and repetitive customer questions. We train staff to use AI safely and build assistants that stay inside your policies.",
    useCases: [
      { title: "Staff AI upskilling", detail: "Hands-on training for branch, operations and head-office teams, with certification." },
      { title: "Policy and circular Q&A", detail: "Search every NRB circular and internal policy in plain Nepali or English." },
      { title: "Document intake", detail: "Pull fields out of forms and scanned documents into your systems, with a human check." },
      { title: "Report drafting", detail: "Monthly MIS and board summaries drafted from your own numbers." },
    ],
    proof: "Trained the IME Group team, with certification.",
    engagement: "Team training plus one workflow pilot",
    waText: "Hi NATDS! I'm from a bank / finance company and want to discuss AI training or automation.",
  },
  {
    id: "development",
    name: "NGOs & development",
    headline: "Less time on donor reports, more time in the field.",
    summary:
      "Development organisations write constantly: proposals, donor reports, case stories, M&E summaries. We teach teams to draft faster without losing their voice, and to make sense of survey data.",
    useCases: [
      { title: "Proposal and donor reports", detail: "Structured drafting workflows that reuse your past reports and logframes." },
      { title: "Field survey analysis", detail: "Clean, code and summarise survey responses, including open-ended answers." },
      { title: "Knowledge base", detail: "One searchable place for project documents, so new staff find answers on day one." },
      { title: "Digital skills training", detail: "Practical sessions for programme and admin staff, at your office." },
    ],
    proof: "Trained the Prakriti Resource Center team on-site.",
    engagement: "On-site training, 1 to 3 days",
    waText: "Hi NATDS! I'm from an NGO / development organisation and want to discuss AI training.",
  },
  {
    id: "research",
    name: "Research & academia",
    headline: "From literature search to a citation-ready draft.",
    summary:
      "Thesis writers, faculty and research teams use AI badly when nobody shows them how. Our Researcher Program teaches literature mining, synthesis, analysis and honest citation as a method.",
    useCases: [
      { title: "Systematic literature review", detail: "Search, screen and map a field with Semantic Scholar, Elicit and Google Scholar." },
      { title: "Deep reading and synthesis", detail: "Work across dozens of papers with NotebookLM and frontier models, every claim sourced." },
      { title: "Analysis pipelines", detail: "Quantitative and qualitative analysis with results you can explain to a committee." },
      { title: "Writing with citations", detail: "AI-aware academic writing that survives peer review and plagiarism checks." },
    ],
    proof: "Delivered AI for Researchers for NIST higher-education faculty, with certification.",
    engagement: "Researcher Program, 2-week intensive",
    waText: "Hi NATDS! I'm interested in the Researcher Program. Please share the details.",
  },
  {
    id: "trade",
    name: "Trade & supply",
    headline: "Orders, stock and quotations without the copy-paste.",
    summary:
      "Distributors, manufacturers and suppliers lose hours moving numbers between WhatsApp, Excel and email. We automate the repetitive parts and give owners a clear view of the business.",
    useCases: [
      { title: "Quotation generator", detail: "Produce accurate quotes from your price list in minutes, in your format." },
      { title: "Order and stock sheets", detail: "Keep inventory and order sheets in sync automatically." },
      { title: "Sales dashboards", detail: "A weekly view of what sold, what's late and who owes what." },
      { title: "Customer replies", detail: "Draft replies to common enquiries, reviewed by your team before sending." },
    ],
    engagement: "Automation pilot, 3 to 4 weeks",
    waText: "Hi NATDS! We're a trading / supply business and want to automate orders, stock or quotations.",
  },
];

/* ─────────────────────────────────────────────
   Services
───────────────────────────────────────────── */
export const SERVICES: Service[] = [
  {
    id: "training",
    title: "Team training",
    description: "Hands-on AI sessions for your staff, built around the documents and tasks they already handle.",
    deliverables: ["On-site or online", "Certificates", "Prompt library to keep"],
  },
  {
    id: "automation",
    title: "Workflow automation",
    description: "We pick one slow, repetitive workflow, automate it, and measure the hours saved before doing the next.",
    deliverables: ["Pilot in weeks", "Measured results", "Your team trained to run it"],
  },
  {
    id: "products",
    title: "Custom AI tools",
    description: "Document Q&A, report generators and assistants that work in Nepali and English, on your data.",
    deliverables: ["Built for Nepali context", "Runs on your accounts", "Documented handover"],
  },
  {
    id: "consulting",
    title: "AI strategy & policy",
    description: "Where AI fits in your organisation, what it will cost, and a one-page policy your staff can follow.",
    deliverables: ["Feasibility review", "Risk and data policy", "90-day roadmap"],
  },
];

/* ─────────────────────────────────────────────
   Training programs
───────────────────────────────────────────── */
export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "prog-managers",
    title: "AI for Managers & Executives",
    description: "Decision intelligence and workload automation for people who lead teams. No hype, no vendor lock-in.",
    target: "Managers, team leads and operations staff",
    duration: "8 sessions, 2 hours each",
    format: "Kathmandu, on-site or live online",
    detailSlug: "/training/ai-for-managers-nepal/",
    intakeNote: "Upcoming event — dedicated AI for Managers intake via +977 974-7887484. Share your role to reserve or discuss team sessions.",
    featured: true,
    status: {
      kind: "upcoming",
      ne: "आगामी कार्यक्रम",
      en: "Upcoming event",
      joinNe: "आगामी ब्याचमा जोडिनुहोस्",
      joinEn: "Join upcoming",
    },
    syllabus: [
      "Map a real week into do, delegate, automate, eliminate",
      "Build a reusable manager prompt library",
      "Set up an 'ask my documents' knowledge workflow",
      "Write one-page decision briefs with evidence",
      "Security, bias and a one-page AI policy",
      "Leave with a 30-day implementation roadmap",
    ],
    waText: "Hi NATDS! I'd like to join the upcoming AI for Managers & Executives event (8 sessions, 2 hrs each). Please share the dates and joining details.",
    waNumber: "9779747887484",
    waDisplay: "+977 974-7887484",
  },
  {
    id: "prog-researchers",
    title: "Researcher Program",
    description: "AI methods for people who do real research: literature, synthesis, analysis and citation-aware writing.",
    target: "Academics, thesis writers and research teams",
    duration: "2-week intensive",
    format: "Kathmandu, on-site or live online",
    detailSlug: "/training/ai-for-researchers-nepal/",
    intakeNote: "Currently happening live (7–9). Available for university faculty cohorts, research teams and thesis writers.",
    featured: true,
    status: {
      kind: "live",
      ne: "हाल सञ्चालनमा · लाइभ ७–९",
      en: "Happening live · 7–9",
      joinNe: "लाइभमा जोडिनुहोस्",
      joinEn: "Join live",
    },
    syllabus: [
      "Literature search with Google Scholar, Semantic Scholar and Elicit",
      "Deep reading and synthesis with NotebookLM, Gemini, GPT and Claude",
      "Verification with research-grounded answer engines",
      "A knowledge base in Zotero and Obsidian",
      "Quantitative analysis with explained results",
      "Qualitative analysis and AI-assisted thematic coding",
      "Academic writing with citation discipline",
    ],
    waText: "Hi NATDS! I'd like to join the live 7-9 Researcher Program currently happening. Please share the joining link and details.",
  },
  {
    id: "prog-professionals",
    title: "AI for Professionals",
    description: "Practical AI for daily output across admin, content, spreadsheet analysis and lightweight internal automations.",
    target: "Engineers, marketers, analysts and admin staff",
    duration: "1-week academy",
    format: "Kathmandu, on-site or live online",
    detailSlug: "/training/corporate-ai-training-nepal/",
    intakeNote: "Available as a cohort academy or tailored in-house team workshop.",
    syllabus: [
      "Automating recurring admin, email and reporting tasks",
      "Structured drafting and research workflows in English and Nepali",
      "Conversational data cleanup and spreadsheet analysis with verification",
      "Building simple no-code and low-code internal automations",
      "Safe document handling, human review and a practical prompt library",
    ],
    waText: "Hi NATDS! I'm interested in the AI for Professionals program. Please share the syllabus.",
  },
  {
    id: "prog-students",
    title: "AI for Students",
    description: "AI literacy, source verification and hands-on prototyping for the next generation of builders and learners.",
    target: "High-school, bachelor's and lifelong learners",
    duration: "4-week bootcamp",
    format: "Kathmandu or live online",
    intakeNote: "Designed for high-school, bachelor's and early-career learners building real projects.",
    syllabus: [
      "Prompting fundamentals and structured problem breakdown",
      "Using AI for study notes, concept checks and exam preparation",
      "Research, source checking and avoiding hallucinated citations",
      "Building a small working AI prototype or study tool",
      "AI ethics, bias, privacy and responsible academic use",
    ],
    waText: "Hi NATDS! I'm interested in the AI for Students program. Please share the syllabus.",
  },
];

/* ─────────────────────────────────────────────
   Recent work (photo gallery)
   → drop images into public/images/events/<slug>/
   and update imagePaths here. See AGENTS.md.
───────────────────────────────────────────── */
export const EVENTS: EventItem[] = [
  {
    id: "ime-group",
    title: "IME Group",
    sector: "Banking & finance",
    location: "Corporate AI upskilling, Kathmandu",
    logo: "/images/events/ime-group/logo.svg",
    note: "An intensive AI and digital skills program for the IME Group team: interactive sessions, hands-on practice on real work tasks, and certification for every participant.",
    imagePaths: [
      "/images/events/ime-group/group-image.jpg",
      "/images/events/ime-group/session.jpg",
      "/images/events/ime-group/certification.jpg",
      "/images/events/ime-group/training-back-view.jpg",
    ],
    certificatePaths: [
      "/images/events/ime-group/certification-female-participants.jpg",
    ],
  },
  {
    id: "prakriti-resource-center",
    title: "Prakriti Resource Center",
    sector: "NGOs & development",
    location: "On-site team training",
    logo: "/images/events/prakriti-resource-center/logo.png",
    note: "AI and digital skills training at the Prakriti Resource Center office: guided sessions, hands-on practice and group problem-solving around the team's own reports.",
    imagePaths: [
      "/images/events/prakriti-resource-center/training-front-right.jpeg",
      "/images/events/prakriti-resource-center/teaching-trainer-and-trainee.jpeg",
      "/images/events/prakriti-resource-center/trainees-reading-board.jpeg",
      "/images/events/prakriti-resource-center/trainee-asking-question.jpeg",
    ],
    feedback: [
      {
        name: "Prakriti Resource Center team",
        role: "Programme & operations team",
        org: "Prakriti Resource Center",
        sectorId: "development",
        duration: "0:48",
        summary: "Team reflections on applying AI workflows to reporting, research synthesis and daily office documentation.",
        aspect: "portrait",
        uploadDate: "2026-12-06",
        src: "/videos/feedback/prc-feedback.mp4",
        poster: "/videos/feedback/prc-feedback-poster.jpg",
      },
      {
        name: "PRC Participant 1",
        role: "Workshop participant",
        org: "Prakriti Resource Center",
        sectorId: "development",
        duration: "1:12",
        summary: "Participant feedback on practical report drafting and document workflows covered in the on-site session.",
        aspect: "portrait",
        uploadDate: "2026-12-06",
        src: "/videos/feedback/prc-participant-1.mp4",
        poster: "/videos/feedback/prc-participant-1-poster.jpg",
      },
      {
        name: "PRC Participant 2",
        role: "Workshop participant",
        org: "Prakriti Resource Center",
        sectorId: "development",
        duration: "0:39",
        summary: "Participant reflection on learning structured prompting and review habits during the PRC training.",
        aspect: "portrait",
        uploadDate: "2026-12-06",
        src: "/videos/feedback/prc-participant-2.mp4",
        poster: "/videos/feedback/prc-participant-2-poster.jpg",
      },
      {
        name: "PRC Participant 3",
        role: "Workshop participant",
        org: "Prakriti Resource Center",
        sectorId: "development",
        duration: "0:20",
        summary: "Quick takeaway from the hands-on Prakriti Resource Center AI workshop.",
        aspect: "portrait",
        uploadDate: "2026-12-06",
        src: "/videos/feedback/prc-participant-3.mp4",
        poster: "/videos/feedback/prc-participant-3-poster.jpg",
      },
      {
        name: "PRC Participant 4",
        role: "Workshop participant",
        org: "Prakriti Resource Center",
        sectorId: "development",
        duration: "0:30",
        summary: "Participant feedback on putting AI tools to work across NGO programme documentation.",
        aspect: "portrait",
        uploadDate: "2026-12-06",
        src: "/videos/feedback/prc-participant-4.mp4",
        poster: "/videos/feedback/prc-participant-4-poster.jpg",
      },
    ],
  },
  {
    id: "nist-higher-education",
    title: "NIST Higher Education Faculty",
    sector: "Research & academia",
    location: "AI for Researchers, Kathmandu",
    date: "December 2026",
    logo: "/images/events/nist-higher-education/logo.png",
    logoDark: true,
    note: "An AI for Researchers program for NIST higher-education faculty: literature discovery, source verification, qualitative analysis and citation-aware academic writing, applied to the participants' own research. Leadership present: Dr. Madhav Prasad Baral (Chairman), Dr. Nava Raj Heka (Campus Chief), Dr. Deelip Raj Pandey (Academic In-charge).",
    imagePaths: [
      "/images/events/nist-higher-education/group-photo.jpeg",
      "/images/events/nist-higher-education/session.jpeg",
      "/images/events/nist-higher-education/session-board.jpeg",
      "/images/events/nist-higher-education/college-leadership.jpeg",
    ],
    videoPaths: [],
    feedback: [
      {
        name: "Dr. Nava Raj Heka",
        role: "Campus Chief",
        org: "NIST Higher Education",
        sectorId: "research",
        duration: "0:06",
        summary: "Campus Chief remarks following the AI for Researchers faculty program at NIST Higher Education.",
        aspect: "portrait",
        uploadDate: "2026-12-06",
        src: "/videos/feedback/dr-nava-raj-heka.mp4",
        poster: "/videos/feedback/dr-nava-raj-heka-poster.jpg",
      },
      {
        name: "Dr. Deelip Raj Pandey",
        role: "Academic In-charge",
        org: "NIST Higher Education",
        sectorId: "research",
        duration: "0:22",
        summary: "Academic leadership perspective on integrating AI research workflows and verification habits into faculty work.",
        aspect: "portrait",
        uploadDate: "2026-12-06",
        src: "/videos/feedback/dr-deelip-raj-pandey.mp4",
        poster: "/videos/feedback/dr-deelip-raj-pandey-poster.jpg",
      },
      {
        name: "Dr. Sudeep K.C",
        role: "Faculty member",
        org: "NIST Higher Education",
        sectorId: "research",
        duration: "0:44",
        summary: "Faculty feedback on applying AI-assisted literature review, synthesis and citation discipline.",
        aspect: "portrait",
        uploadDate: "2026-12-06",
        src: "/videos/feedback/dr-sudeep-kc.mp4",
        poster: "/videos/feedback/dr-sudeep-kc-poster.jpg",
      },
      {
        name: "Nitesh Kumar Patel",
        role: "Faculty member",
        org: "NIST Higher Education",
        sectorId: "research",
        duration: "0:07",
        summary: "Short faculty takeaway from the NATDS Researcher Program at NIST Higher Education.",
        aspect: "portrait",
        uploadDate: "2026-12-06",
        src: "/videos/feedback/nitesh-kumar-patel.mp4",
        poster: "/videos/feedback/nitesh-kumar-patel-poster.jpg",
      },
    ],
    certificatePaths: [
      "/images/events/nist-higher-education/certificates/dr-deelip-raj-pandey.jpeg",
      "/images/events/nist-higher-education/certificates/dr-era-tuladhar.jpeg",
      "/images/events/nist-higher-education/certificates/dr-sarala-manandhar.jpeg",
      "/images/events/nist-higher-education/certificates/dr-sudeep-kc.jpeg",
      "/images/events/nist-higher-education/certificates/ashik-tiwari.jpeg",
      "/images/events/nist-higher-education/certificates/smarika-dahal.jpeg",
      "/images/events/nist-higher-education/certificates/nitesh-kumar-patel.jpeg",
      "/images/events/nist-higher-education/certificates/sangita-shakya.jpeg",
      "/images/events/nist-higher-education/certificates/sujana-shakya.jpeg",
      "/images/events/nist-higher-education/certificates/adit-sangroula.jpeg",
      "/images/events/nist-higher-education/certificates/unidentified-1.jpeg",
      "/images/events/nist-higher-education/certificates/unidentified-2.jpeg",
      "/images/events/nist-higher-education/certificates/unidentified-3.jpeg",
      "/images/events/nist-higher-education/certificates/unidentified-4.jpeg",
    ],
    participants: [
      "Dr. Deelip Raj Pandey",
      "Dr. Era Tuladhar",
      "Dr. Sarala Manandhar",
      "Dr. Sudeep K.C",
      "Dr. Sabyata Gautam",
      "Ashik Tiwari",
      "Anil Prasad Shah",
      "Smarika Dahal",
      "Swostika Mainali",
      "Nitesh Kumar Patel",
      "Niraj Paudel",
      "Sangita Shakya",
      "Sujan Adhikari",
      "Sujana Shakya",
      "Adit Sangroula",
      "Sandhya Adhikari",
      "Yojana Ghimire",
    ],
  },
];

/* ─────────────────────────────────────────────
   Campaign videos (curated briefs & program previews)
───────────────────────────────────────────── */
export const CAMPAIGN_VIDEOS: CampaignVideo[] = [
  {
    id: "camp-managers-intro",
    title: "AI for Managers — program overview",
    src: "/videos/campaign/ai-for-managers-intro.mp4",
    poster: "/videos/campaign/ai-for-managers-intro-poster.jpg",
    aspect: "portrait",
    duration: "0:56",
    caption: "An overview of the eight-session AI for Managers & Executives program for Nepali team leaders.",
    sectorId: "managers",
    uploadDate: "2026-12-06",
  },
  {
    id: "camp-executive-brief",
    title: "Executive AI brief — 12-second overview",
    src: "/videos/campaign/executive-ai-brief.mp4",
    poster: "/videos/campaign/executive-ai-brief-poster.jpg",
    aspect: "landscape",
    duration: "0:12",
    caption: "Practical AI workflows built for Nepali executives, managers and operations teams.",
    sectorId: "managers",
    uploadDate: "2026-12-06",
  },
  {
    id: "camp-leadership-clip",
    title: "AI for leadership and team workflows",
    src: "/videos/campaign/leadership-ai-clip.mp4",
    poster: "/videos/campaign/leadership-ai-clip-poster.jpg",
    aspect: "landscape",
    duration: "0:24",
    caption: "How structured AI habits and human review turn recurring team tasks into faster workflows.",
    sectorId: "managers",
    uploadDate: "2026-12-06",
  },
  {
    id: "camp-natds-overview",
    title: "NATDS training & automation overview",
    src: "/videos/campaign/natds-overview-vertical.mp4",
    poster: "/videos/campaign/natds-overview-vertical-poster.jpg",
    aspect: "portrait",
    duration: "0:20",
    caption: "Hands-on AI training and custom workflow automation from NATDS in Kathmandu.",
    sectorId: "general",
    uploadDate: "2026-12-06",
  },
];

/* ─────────────────────────────────────────────
   Field Notes (editorial SEO snippets — newest first)
   → each note links to a static article at
     public/field-notes/<slug>.html — update both.
───────────────────────────────────────────── */
export const FIELD_NOTES: FieldNote[] = [
  {
    id: "note-manager-prompts",
    slug: "ai-prompts-for-managers-nepal",
    title: "AI prompts every manager should save",
    date: "Dec 2026",
    excerpt:
      "Six copy-ready prompts for reports, meetings, updates and decisions — plus the review habit that keeps the manager accountable.",
    keywords: ["ai prompts for managers", "manager ai nepal", "ai literacy training kathmandu", "ai for managers nepal"],
  },
  {
    id: "note-training-nepal",
    slug: "ai-training-in-nepal",
    title: "AI training in Nepal: a practical guide for teams",
    date: "Nov 2026",
    excerpt:
      "Formats, curriculum, questions to ask and one measure to check afterwards — how to choose AI training that changes real work.",
    keywords: ["ai training nepal", "ai courses nepal", "practical ai training nepal", "ai training kathmandu"],
  },
  {
    id: "note-training-kathmandu",
    slug: "practical-ai-training-kathmandu",
    title: "Practical AI training in Kathmandu: a local guide",
    date: "Nov 2026",
    excerpt:
      "Classroom, live online or in your office: what practical training in Kathmandu, Lalitpur and Bhaktapur should actually look like.",
    keywords: ["ai training kathmandu", "practical ai training kathmandu", "ai courses kathmandu", "ai training lalitpur"],
  },
  {
    id: "note-corporate-nepal",
    slug: "corporate-ai-training-nepal",
    title: "Corporate AI training in Nepal: a team rollout",
    date: "Nov 2026",
    excerpt:
      "Pick one workflow, train managers first, write a small use policy and measure the result before expanding the rollout.",
    keywords: ["corporate ai training nepal", "ai training for managers nepal", "team ai training", "ai training corporate"],
  },
  {
    id: "note-training-pokhara",
    slug: "ai-training-pokhara",
    title: "AI training in Pokhara: on-site, online or hybrid",
    date: "Nov 2026",
    excerpt:
      "Delivery options for teams in Pokhara and Gandaki, with a realistic two-week plan and a preparation checklist.",
    keywords: ["ai training pokhara", "ai courses pokhara", "ai training gandaki", "ai training butwal"],
  },
  {
    id: "note-managers-nepal",
    slug: "ai-for-managers-nepal",
    title: "AI for Managers in Nepal: A practical first week",
    date: "Sep 2026",
    excerpt:
      "What 'AI for managers' actually means at a Kathmandu company — where a manager's week gives up hours first, and how an 8-session program maps onto it.",
    keywords: ["ai for managers", "manager ai", "ai for managers nepal", "ai training kathmandu"],
  },
  {
    id: "note-business-kathmandu",
    slug: "ai-tools-for-business-kathmandu",
    title: "AI tools for business in Kathmandu: honest picks",
    date: "Aug 2026",
    excerpt:
      "The tools Nepali businesses actually adopt — document Q&A, meeting summaries, and decision briefs — and which ones quietly fail in a low-data environment.",
    keywords: ["ai for business", "ai tools kathmandu", "ai at kathmandu", "ai automation nepal"],
  },
  {
    id: "note-research-nepal",
    slug: "ai-for-researchers-nepal",
    title: "AI for researchers in Nepal: from literature to citations",
    date: "Aug 2026",
    excerpt:
      "How NATDS's Researcher Program teaches literature mining, synthesis and citation-aware writing to academics and thesis writers across Nepal.",
    keywords: ["ai for researchers", "ai research nepal", "researcher program", "research ai kathmandu"],
  },
  {
    id: "note-skill-gap",
    slug: "ai-skill-gap-nepal",
    title: "The AI skill gap in Nepal is an operations gap",
    date: "Jul 2026",
    excerpt:
      "Most Nepali organisations don't lack AI tools — they lack the workflows to use them. Why training beats tooling, and where to start.",
    keywords: ["ai training nepal", "ai upskilling", "digital skills kathmandu", "ai adoption nepal"],
  },
];

/* ─────────────────────────────────────────────
   Frequently asked questions (homepage FAQ + FAQPage JSON-LD)
───────────────────────────────────────────── */
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-language",
    question: "Are training sessions facilitated in English or Nepali?",
    answer:
      "Rooms are facilitated in English or Nepali — or a mix of both — depending on what helps your team work comfortably. Written materials, prompt libraries and certificates are provided in clear English, and custom AI tools can work across Nepali and English documents.",
  },
  {
    id: "faq-privacy",
    question: "How do you handle confidential company, client or research data?",
    answer:
      "Workshops use non-confidential or de-identified sample documents so sensitive customer, beneficiary or commercial records are never exposed. Every training includes practical boundaries on what staff can share with AI tools and when human review is required; custom automation pilots run on your own accounts.",
  },
  {
    id: "faq-nontechnical",
    question: "Do participants need a coding or technical background?",
    answer:
      "No. Most NATDS sessions are built for managers, programme staff, researchers, banking teams and operations leads with no coding background. Participants only need a laptop and familiarity with the reports, spreadsheets or documents they already handle at work.",
  },
  {
    id: "faq-location",
    question: "Do you train teams outside Kathmandu, such as in Pokhara or on-site?",
    answer:
      "NATDS is based in Kathmandu and delivers on-site workshops across the Kathmandu Valley, live online cohorts nationwide, and tailored on-site sessions in Pokhara and other cities by arrangement. Share your location, team size and preferred format on WhatsApp to discuss scheduling.",
  },
  {
    id: "faq-verify",
    question: "Do participants receive certificates that can be verified online?",
    answer:
      "Yes. Participants who complete our training programs receive a numbered NATDS certificate whose ID can be verified anytime on our public certificate verification page at /verify/.",
  },
  {
    id: "faq-scoping",
    question: "How are team workshops and automation pilots scoped?",
    answer:
      "Scope, schedule and fees depend on group size, sector workflows and whether you need training alone or a workflow automation pilot. Message us on WhatsApp with your team role, headcount and one recurring task you want to improve, and we will share a tailored outline.",
  },
  {
    id: "faq-numbers",
    question: "Which WhatsApp number should I message?",
    answer:
      "For corporate team training, the Researcher Program, workflow automation or general enquiries, message +977 981-8488715. For individual or team intake into AI for Managers & Executives, message the dedicated Managers intake line at +977 974-7887484.",
  },
];

/* ─────────────────────────────────────────────
   Approach (how an engagement runs — a real sequence)
───────────────────────────────────────────── */
export const APPROACH: ApproachPoint[] = [
  {
    id: "ap-map",
    title: "Map the work",
    duration: "Week 1",
    description: "We sit with your team and list where the hours go: the reports, the documents, the waiting.",
  },
  {
    id: "ap-pilot",
    title: "Pilot one workflow",
    duration: "Weeks 2–4",
    description: "We automate the single workflow with the clearest payoff and measure the time it saves.",
  },
  {
    id: "ap-train",
    title: "Train the team",
    duration: "Alongside",
    description: "Your people learn to run it, fix it and extend it, in sessions built on their own work.",
  },
  {
    id: "ap-handover",
    title: "Hand over",
    duration: "Week 5 onward",
    description: "Documented, on your accounts, yours to keep. We stay on call while it beds in.",
  },
];
