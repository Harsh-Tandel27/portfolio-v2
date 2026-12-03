// Hackathons, experience and education.
// Sources: certificates in Google Drive, the resume (Feb 2026) and the
// hackathon achievements PDF (certificates + award photos, 2026).
// Only wins are listed: any placing (1st, runner-up, 3rd, podium) counts as a win.
// The list matches the achievements on the resume (8 wins).
//
// Photos live in /public/hackathons. Add one with { src, alt, kind } in `photos`;
// the first photo is the card's cover.

export type HackathonPhoto = {
  src: string;
  alt: string;
  kind: "Award" | "Certificate";
  /** Pixel size, so frames can match the photo's own shape instead of cropping it. */
  w: number;
  h: number;
  /** CSS object-position for small fixed-shape thumbnails: keeps the group of people in view. */
  focus: string;
};

// Sizes of the files in /public/hackathons; focus = centre of the detected faces.
const PHOTO_META: Record<string, [w: number, h: number, focus: string]> = {
  "codeverse-3-award": [1068, 1067, "50% 30%"],
  "codeverse-3-certificate": [1177, 851, "50% 50%"],
  "hacksync-2-award": [1320, 803, "52% 31%"],
  "hacksync-2-certificate": [1600, 1077, "50% 50%"],
  "nurofest-2023-award": [1320, 814, "52% 22%"],
  "rubix-26-certificate": [1600, 1166, "50% 50%"],
  "spit-2026-award": [900, 1195, "47% 37%"],
  "spit-2026-certificate": [1600, 1124, "50% 50%"],
  "syn3rgy-3-award": [960, 1280, "50% 20%"],
  "syn3rgy-3-certificate": [1600, 1108, "50% 50%"],
  "tsec-hacks-2026-award": [1024, 747, "47% 44%"],
  "tsec-hacks-2026-certificate": [1600, 1129, "50% 50%"],
};

export type Hackathon = {
  name: string;
  result: "1st place" | "Winner" | "Runner-up" | "3rd place" | "Podium";
  host?: string;
  date: string;
  year: number;
  team?: string;
  /** Slug from projects.ts built at this event. */
  project?: string;
  note?: string;
  photos?: HackathonPhoto[];
};

const photo = (slug: string, event: string, kind: HackathonPhoto["kind"]): HackathonPhoto => {
  const key = `${slug}-${kind.toLowerCase()}`;
  const [w, h, focus] = PHOTO_META[key] ?? [1600, 1200, "50% 50%"];
  return {
    src: `/hackathons/${key}.jpg`,
    alt: kind === "Award" ? `Award photo at ${event}` : `${event} certificate`,
    kind,
    w,
    h,
    focus,
  };
};

export const hackathons: Hackathon[] = [
  {
    name: "SYN3RGY 3.0",
    result: "Runner-up",
    host: "Dwarkadas J. Sanghvi College of Engineering, Mumbai",
    date: "Apr 2026",
    year: 2026,
    team: "1HP Clutch",
    note: "First runner-up · DJS ISACA x DJS ACM SIGAI x DJS NSDC",
    photos: [photo("syn3rgy-3", "SYN3RGY 3.0", "Award"), photo("syn3rgy-3", "SYN3RGY 3.0", "Certificate")],
  },
  {
    name: "S.P.I.T. Hackathon 2026",
    result: "1st place",
    host: "Sardar Patel Institute of Technology, Mumbai",
    date: "Feb 2026",
    year: 2026,
    team: "1HP Clutch",
    project: "myth",
    note: "Organised by CSI S.P.I.T. and IIC S.P.I.T.",
    photos: [photo("spit-2026", "S.P.I.T. Hackathon 2026", "Award"), photo("spit-2026", "S.P.I.T. Hackathon 2026", "Certificate")],
  },
  {
    name: "TSEC Hacks 2026",
    result: "1st place",
    host: "Thadomal Shahani Engineering College, Mumbai",
    date: "Feb 2026",
    year: 2026,
    note: "24-hour offline hackathon · ₹30,000 prize",
    photos: [photo("tsec-hacks-2026", "TSEC Hacks 2026", "Award"), photo("tsec-hacks-2026", "TSEC Hacks 2026", "Certificate")],
  },
  {
    name: "Rubix '26",
    result: "3rd place",
    host: "CSI Student Chapter, TSEC, Mumbai",
    date: "Jan 2026",
    year: 2026,
    team: "1HP Clutch",
    project: "unisense",
    photos: [photo("rubix-26", "Rubix '26", "Certificate")],
  },
  {
    name: "HackSync II",
    result: "1st place",
    host: "Google Developer Groups, TSEC, Mumbai",
    date: "Jan 2026",
    year: 2026,
    note: "First place in the AI-ML domain",
    photos: [photo("hacksync-2", "HackSync II", "Award"), photo("hacksync-2", "HackSync II", "Certificate")],
  },
  {
    name: "CodeVerse 3.0",
    result: "Winner",
    host: "Vidyavardhini's Bhausaheb Vartak Polytechnic, Vasai",
    date: "Jan 2026",
    year: 2026,
    team: "1HP Clutch",
    note: "₹15,000 prize",
    photos: [photo("codeverse-3", "CodeVerse 3.0", "Award"), photo("codeverse-3", "CodeVerse 3.0", "Certificate")],
  },
  {
    name: "Nurofest",
    result: "Podium",
    date: "2023",
    year: 2023,
    photos: [photo("nurofest-2023", "Nurofest", "Award")],
  },
  {
    name: "CodeVerse 1.0",
    result: "Podium",
    host: "Vidyavardhini's Bhausaheb Vartak Polytechnic, Vasai",
    date: "2022",
    year: 2022,
    note: "Where the hackathon habit started",
  },
];

export const wins = hackathons.length;
export const firstPlaces = hackathons.filter((h) => h.result === "1st place" || h.result === "Winner").length;

export const timeline: { when: string; title: string; place: string; text: string }[] = [
  {
    when: "Sep 2024 – Present",
    title: "B.E. Computer Engineering",
    place: "St. Francis Institute of Technology, Mumbai",
    text: "Final-year project: EduGen, an AI academic document automation system.",
  },
  {
    when: "Jun – Jul 2023",
    title: "Web Development Intern",
    place: "Mira-Bhayandar Municipal Corporation",
    text: "Built and deployed the municipal website, including an interactive Carbon Footprint Calculator for citizens to track daily emissions.",
  },
  {
    when: "Aug 2021 – Jun 2024",
    title: "Diploma, Computer Engineering",
    place: "Vidyavardhini's Bhausaheb Vartak Polytechnic",
    text: "Where the hackathon habit started, with CodeVerse 1.0.",
  },
];
