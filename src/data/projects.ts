// Projects shown in the spinning gallery, the index list and the PC "OS" mode.
//
// Repos checked and left out on purpose (unfinished):
//   - Chess-Engine     : board + raw moves only, no move validation / engine
//   - NMIMS_CC (LogiX) : repository holds only a README
//   - landing_page     : demo fixture for another tool, not a product
//   - oc-swyn          : fork of an existing open-source codebase, "Hello World" README
// Removed at the owner's request: Carbon Footprint Calculator, Self-Healing Agent,
// ET AI Concierge, City Pulse Dashboard, Decor-Deck, WivSafe, StudyFreak,
// Bail Reckoner, SignSense.
//
// To add a demo video: put the file in /public/projects/<slug>.mp4 and set `video`.
// An optional still frame goes in /public/projects/<slug>.jpg as `poster`.
// Screenshots go in /public/projects/gallery and are listed in `gallery`; without a
// video the popup shows them as a slideshow. `image` is the cover art.

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  category: "AI / ML" | "Full-Stack" | "Data" | "Computer Vision" | "Web";
  role: "Owner" | "Contributor";
  team?: string;
  /** Shown as a badge. Leave unset for finished work. */
  status?: "In progress";
  year: number;
  /** Public source link. Leave unset for private repos; the button is hidden. */
  repo?: string;
  live?: string;
  video?: string;
  poster?: string;
  /** Real screenshot used as the cover art (instead of the generated cover). */
  image?: string;
  /** Extra screenshots shown in the project popup (a slideshow when there is no video). */
  gallery?: string[];
  /** Accent hue (0-360) for the generated cover shown until a video is added. */
  hue: number;
};

export const projects: Project[] = [
  {
    slug: "myth",
    title: "MYTH 2.0",
    tagline: "AI agent platform that turns a prompt into a working app",
    description:
      "Won first place at S.P.I.T. Hackathon 2026 with team 1HP Clutch. Describe an app in plain English and MYTH's agents build it: React sites, full-stack MERN apps, React Native (Expo) apps and Streamlit dashboards, written straight into isolated E2B cloud sandboxes with a live preview.",
    highlights: [
      "Four LLM providers (Gemini, Claude, GPT-4o, Llama 3.3 via Groq) behind one streaming API",
      "Edit-intent classifier (7 edit types) plus a context selector that trims project files to the token budget, cutting hallucinated edits",
      "File-search tool (keyword and regex over the sandbox) so the agent finds the exact lines to change",
      "Atomic credit billing on SQL (Turso, Drizzle ORM) with Clerk auth, Razorpay payments and Sentry monitoring",
    ],
    stack: ["Next.js 15", "TypeScript", "Vercel AI SDK", "E2B", "Turso", "Drizzle ORM", "Clerk", "Razorpay", "Sentry"],
    category: "AI / ML",
    role: "Owner",
    team: "1HP Clutch · S.P.I.T. Hackathon 2026",
    year: 2026,
    video: "/projects/myth.mp4",
    poster: "/projects/myth-poster.jpg",
    hue: 260,
  },
  {
    slug: "prepora",
    title: "Prepora",
    tagline: "AI voice mock interviews with scored feedback",
    description:
      "A spoken mock-interview platform. Pick a role, level and stack; an AI interviewer asks questions out loud, you answer by voice, and you get scored feedback on content and delivery. Questions and scores come from Python ML models, not a single LLM call.",
    highlights: [
      "TF-IDF + cosine recommender picks questions by role, stack and difficulty",
      "Speech scoring for filler words, pace, pauses and vocabulary",
      "Outcome model trained on ~53k interview records",
      "Random Forest success predictor on 18 features, with confidence scores and feature importance",
      "Deepgram / ElevenLabs voice, Firebase auth and dashboard",
    ],
    stack: ["Next.js 15", "TypeScript", "Python", "scikit-learn", "NLTK", "Firebase", "Deepgram"],
    category: "AI / ML",
    role: "Owner",
    year: 2025,
    repo: "https://github.com/Harsh-Tandel27/prepora",
    image: "/projects/gallery/prepora-hero.jpg",
    gallery: [
      "/projects/gallery/prepora-hero.jpg",
      "/projects/gallery/prepora-features.jpg",
      "/projects/gallery/prepora-how.jpg",
      "/projects/gallery/prepora-pricing.jpg",
    ],
    hue: 4,
  },
  {
    slug: "dashcart",
    title: "DashCart",
    tagline: "Vendor-first commerce portal for local shops and vegetable sellers",
    description:
      "Built by team 1HP Clutch at Recursion 7.0. A vendor-first commerce portal for local shops and vegetable sellers. Vendors speak to update stock in Hindi or Marathi (\"potatoes, 30 rupees, 40 kilo\") and snap a photo to grade freshness; verified produce goes live on a map for nearby buyers. Separate apps for customers, vendors, delivery agents and admins share one real-time order pipeline.",
    highlights: [
      "Voice inventory in Hindi / Marathi with GPT-4o + Deepgram Nova-2",
      "Vision Fresh: Gemini Vision grades produce 0-100 and suggests a fair price",
      "Live geospatial map, GPS delivery tracking and proof of delivery",
      "IoT soil kits feed moisture and temperature to the farmer's profile",
      "MongoDB Atlas + Pusher for real-time order and stock updates",
      "Tool-using shopping agent on Gemini function calling: product search, nearby-vendor lookup and user context, returning structured JSON",
      "Cart-aware product recommendations served from a Python service, plus a product search API",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB Atlas", "Pusher", "GPT-4o", "Gemini", "Deepgram", "Python"],
    category: "Full-Stack",
    role: "Owner",
    team: "1HP Clutch · Recursion 7.0",
    year: 2026,
    image: "/projects/dashcart.jpg",
    gallery: [
      "/projects/gallery/dashcart-admin.jpg",
      "/projects/gallery/dashcart-customer.jpg",
      "/projects/gallery/dashcart-vendor.jpg",
      "/projects/gallery/dashcart-delivery.jpg",
    ],
    hue: 16,
  },
  {
    slug: "unisense",
    title: "UNISENSE",
    tagline: "Voice-first AI vision assistant for blind and low-vision users",
    description:
      "A phone web app you use without looking at it. Swipe to start, ask \"what's in front of me?\" and UNISENSE describes the scene out loud in English, Hindi or Marathi. It also warns about cars and people moving towards you, remembers where you put things, and raises an SOS with your location if it hears repeated calls for help.",
    highlights: [
      "Agentic voice loop: GPT-4o-mini decides when to call a describe_scene tool; a vision model answers in under 3 seconds",
      "On-device COCO-SSD (TensorFlow.js) at ~30 FPS flags fast-approaching cars and people with spoken and haptic alerts",
      "Passive SOS: three distress words (help, bachao, madad) within 30 seconds send GPS coordinates",
      "Object memory in Convex: \"I put my keys on the kitchen table\", later \"where are my keys?\"",
      "Vapi voice stack (Deepgram Nova-2, ElevenLabs), Upstash Redis frame cache, ESP32-CAM wearable firmware",
    ],
    stack: ["Next.js 16", "React 19", "Vapi", "GPT-4o-mini", "Gemini Vision", "TensorFlow.js", "Upstash Redis", "Convex", "ESP32-CAM"],
    category: "Computer Vision",
    role: "Owner",
    team: "1HP Clutch · Rubix '26",
    year: 2026,
    image: "/projects/unisense.jpg",
    video: "/projects/unisense.mp4",
    poster: "/projects/unisense-poster.jpg",
    gallery: [
      "/projects/gallery/unisense-vision.jpg",
      "/projects/gallery/unisense-home.jpg",
      "/projects/gallery/unisense-navigate.jpg",
      "/projects/gallery/unisense-architecture.jpg",
    ],
    hue: 190,
  },
  {
    slug: "edugen",
    title: "EduGen",
    tagline: "AI pipeline for question papers, answer checking and session plans",
    description:
      "Final-year B.E. project with Aman Mansuri, Kaustub Lade and Arfa Shaikh. EduGen turns a syllabus and past papers into a Bloom-tagged question bank, drafts balanced question papers, marks scanned handwritten answer books against faculty rubrics with evidence for every mark, and builds lecture-wise session plans that re-plan as the term slips.",
    highlights: [
      "84 scanned past papers OCR'd into 228 Bloom-tagged questions",
      "Blueprint-driven paper drafts scored on seven computed quality checks (current drafts score 57% to 90%)",
      "Low-confidence OCR text is flagged and kept out of the question bank",
      "Handwriting transcribed by a vision model; marking itself never calls an LLM",
      "No mark is published before faculty review",
      "Session plans built from the academic calendar, with progress tracking",
    ],
    stack: ["Next.js 16", "React 19", "Python", "PyMuPDF", "Tesseract OCR", "Vision LLM", "LangGraph", "MongoDB", "Neo4j"],
    category: "AI / ML",
    role: "Owner",
    team: "Major project · SFIT",
    status: "In progress",
    year: 2026,
    image: "/projects/gallery/edugen-analytics.jpg",
    gallery: [
      "/projects/gallery/edugen-analytics.jpg",
      "/projects/gallery/edugen-questions.jpg",
      "/projects/gallery/edugen-papers.jpg",
      "/projects/gallery/edugen-generate.jpg",
      "/projects/gallery/edugen-subjects.jpg",
      "/projects/gallery/edugen-login.jpg",
    ],
    hue: 6,
  },
  {
    slug: "logiq",
    title: "LogIQ",
    tagline: "Distributed log intelligence: 4,782 errors in, 1 Slack alert out",
    description:
      "A Lambda-architecture big-data framework for application monitoring. LogIQ drops healthy logs, merges duplicates into a handful of alerts, grades them, traces the failure to the root-cause service through a dependency graph, and sends one Slack message with an incident report.",
    highlights: [
      "Kafka ingest, Spark streaming + batch MapReduce over HDFS",
      "Bloom filter + TF-IDF similarity collapses duplicate alerts",
      "Logistic Regression severity grading trained on Loghub data",
      "Neo4j traversal finds the root cause; Next.js incident dashboard",
    ],
    stack: ["Kafka", "Spark", "HDFS", "MongoDB", "Neo4j", "FastAPI", "Next.js"],
    category: "Data",
    role: "Owner",
    year: 2026,
    repo: "https://github.com/Harsh-Tandel27/LogIQ",
    image: "/projects/gallery/logiq-dashboard.jpg",
    video: "/projects/logiq.mp4",
    poster: "/projects/logiq-poster.jpg",
    gallery: [
      "/projects/gallery/logiq-dashboard.jpg",
      "/projects/gallery/logiq-incident.jpg",
      "/projects/gallery/logiq-trace.jpg",
      "/projects/gallery/logiq-simulator.jpg",
    ],
    hue: 18,
  },
  {
    slug: "face-flex",
    title: "Face-Flex",
    tagline: "Attendance that recognises students by face",
    description:
      "A desktop attendance system that replaces roll call with a webcam. Each student's face is captured once, an LBPH model is trained on the crops, and from then on students are recognised live and marked present with a timestamp.",
    highlights: [
      "Haar cascade detection + LBPH recogniser (77% confidence gate)",
      "Student, training, detector and attendance panels",
      "CSV import / export synced with MySQL",
    ],
    stack: ["Python", "OpenCV", "Tkinter", "MySQL"],
    category: "Computer Vision",
    role: "Owner",
    year: 2024,
    repo: "https://github.com/Harsh-Tandel27/Face-Flex",
    image: "/projects/gallery/faceflex-menu.jpg",
    gallery: [
      "/projects/gallery/faceflex-menu.jpg",
      "/projects/gallery/faceflex-login.jpg",
      "/projects/gallery/faceflex-register.jpg",
      "/projects/gallery/faceflex-training.jpg",
      "/projects/gallery/faceflex-attendance.jpg",
    ],
    hue: 0,
  },
];

export const stats = {
  projects: projects.length,
  collaborations: projects.filter((p) => p.role === "Contributor").length,
  technologies: new Set(projects.flatMap((p) => p.stack)).size,
};
