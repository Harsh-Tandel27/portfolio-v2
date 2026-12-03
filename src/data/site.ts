// Edit this file to change personal details shown across the site.
// Optional fields (set to null) are hidden automatically.

export const site = {
  firstName: "Harsh",
  lastName: "Tandel",
  role: "Full-Stack & AI/ML Developer",
  roles: ["Full-Stack Developer", "AI / ML Engineer", "Data Pipelines", "Hackathon Builder"],
  intro:
    "I build products end to end: Next.js frontends, Python services, ML models and the data pipelines between them. I like turning messy problems into tools people actually use.",
  tagline: "Turning ideas into shipped, intelligent software.",
  location: "Mumbai, IN",
  timezone: "Asia/Kolkata",
  email: "harshtandel27925@gmail.com",
  github: "https://github.com/Harsh-Tandel27",
  githubHandle: "Harsh-Tandel27",
  linkedin: "https://www.linkedin.com/in/harsh-tandel/" as string | null,
  resume: "/Harsh_Tandel_Resume.pdf" as string | null,
  // Drop your photo in /public (for example /public/me.png) and set the path here.
  portrait: "/portrait-bust.png" as string | null,
  /** Square head-and-shoulders crop for small round avatars and icons. */
  avatar: "/avatar-hq.jpg" as string | null,
  available: true,
};

// Groups follow the resume (Nov 2026), plus frontend and data tools used in the projects.
export const skills: { group: string; items: string[] }[] = [
  {
    group: "LLMs & Agents",
    items: [
      "Prompt engineering",
      "Tool / function calling",
      "Structured outputs (JSON Schema)",
      "Multi-turn context",
      "Multi-provider orchestration (Gemini, Claude, GPT-4o, Llama 3.3)",
      "Vercel AI SDK",
      "Vision-language models",
    ],
  },
  {
    group: "Retrieval & ML",
    items: ["Search", "Recommendation systems", "TF-IDF", "Cosine similarity", "Ranking", "scikit-learn", "NLTK", "pandas", "OCR", "OpenCV", "TensorFlow / Keras"],
  },
  {
    group: "Backend & Data",
    items: ["Python", "Flask", "FastAPI", "REST APIs", "Next.js API routes", "SQL (SQLite / Turso, Drizzle ORM)", "MongoDB", "Firebase", "Neo4j", "Kafka", "Spark", "HDFS"],
  },
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind", "HTML / CSS"] },
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++"] },
  { group: "Cloud & Tools", items: ["E2B cloud sandboxes", "Vercel", "Sentry", "Git", "GitHub"] },
];

export const marquee = [
  "Next.js",
  "TypeScript",
  "Python",
  "FastAPI",
  "Spark",
  "Kafka",
  "OpenCV",
  "scikit-learn",
  "MongoDB",
  "Neo4j",
  "Firebase",
  "Groq",
  "Gemini",
  "Stripe",
];
