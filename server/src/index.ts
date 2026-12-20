import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

const BOOKINGS_FILE = path.join(process.cwd(), "bookings.json");

type Slot = { date: string; time: string };

export type TrackType = "Universities" | "Competitions & Exams";
export type DegreeLevel = "Bachelors" | "Masters" | "MBA" | "Program / Exam";

export interface PeerMentor {
  id: string;
  name: string;
  track: TrackType;
  institution: string;
  region: string;
  degree: DegreeLevel;
  category: string;
  cohort: string;
  headline: string;
  fee: number;
  rating: number;
  sessions: number;
  color: string;
  badges: string[];
  slots: Slot[];
}

export const MENTORS: PeerMentor[] = [
  // ================= UNIVERSITIES (BACHELORS, MASTERS, MBA) =================
  {
    id: "mit-ug-1",
    name: "Rohan Deshmukh",
    track: "Universities",
    institution: "MIT",
    region: "United States",
    degree: "Bachelors",
    category: "STEM & CS",
    cohort: "Class of 2028 · EECS",
    headline: "Admitted to MIT EECS & Caltech — how I framed research + maker logs without fake hooks",
    fee: 2800,
    rating: 99,
    sessions: 312,
    color: "#28328c",
    badges: ["MIT EECS", "Common App", "Maker Portfolio", "Bachelors"],
    slots: [
      { date: "2026-12-20", time: "18:00" },
      { date: "2026-12-21", time: "19:30" },
    ],
  },
  {
    id: "stanford-ms-1",
    name: "Ananya Sen",
    track: "Universities",
    institution: "Stanford",
    region: "United States",
    degree: "Masters",
    category: "STEM & CS",
    cohort: "MS CS '27 · AI Track",
    headline: "Is MS CS worth $120k+ vs funded research? Honest breakdown of admits & ROI",
    fee: 3200,
    rating: 98,
    sessions: 214,
    color: "#8c1515",
    badges: ["Stanford MS CS", "SOP Review", "ROI Reality Check", "Masters"],
    slots: [
      { date: "2026-12-21", time: "17:00" },
      { date: "2026-12-22", time: "18:30" },
    ],
  },
  {
    id: "harvard-ug-1",
    name: "Kabir Sethi",
    track: "Universities",
    institution: "Harvard",
    region: "United States",
    degree: "Bachelors",
    category: "Liberal Arts & Econ",
    cohort: "AB '28 · Economics & Gov",
    headline: "REA vs RD trade-offs, financial aid appeals, and what actually stood out in my essays",
    fee: 3500,
    rating: 99,
    sessions: 360,
    color: "#a51c30",
    badges: ["Harvard REA", "Financial Aid", "Narrative Essays", "Bachelors"],
    slots: [
      { date: "2026-12-22", time: "16:30" },
      { date: "2026-12-23", time: "17:00" },
    ],
  },
  {
    id: "penn-mba-1",
    name: "Siddharth Menon",
    track: "Universities",
    institution: "UPenn (Wharton)",
    region: "United States",
    degree: "MBA",
    category: "MBA & Finance",
    cohort: "Wharton MBA '27 · Finance",
    headline: "Pivoting from consulting/ops to Wharton MBA — TBD interview prep & debt payoff math",
    fee: 3800,
    rating: 99,
    sessions: 285,
    color: "#011f5b",
    badges: ["Wharton MBA", "TBD Prep", "GMAT 735", "MBA"],
    slots: [
      { date: "2026-12-20", time: "19:00" },
      { date: "2026-12-21", time: "16:30" },
    ],
  },
  {
    id: "yale-ug-1",
    name: "Meera Subramanian",
    track: "Universities",
    institution: "Yale",
    region: "United States",
    degree: "Bachelors",
    category: "Humanities & Policy",
    cohort: "BA '28 · Global Affairs",
    headline: "Why I picked Yale over UK offers — residential colleges, supplements, and faculty access",
    fee: 3100,
    rating: 98,
    sessions: 192,
    color: "#00356b",
    badges: ["Yale BA", "Supplements", "Interview", "Bachelors"],
    slots: [
      { date: "2026-12-21", time: "18:00" },
    ],
  },
  {
    id: "michigan-ms-1",
    name: "Harshvardhan Rao",
    track: "Universities",
    institution: "University of Michigan",
    region: "United States",
    degree: "Masters",
    category: "Engineering & Data",
    cohort: "MSE Data Science '27",
    headline: "Ann Arbor vs other US public MS offers — living costs, RA/TA stipends, and recruiting",
    fee: 2100,
    rating: 97,
    sessions: 164,
    color: "#00274c",
    badges: ["UMich MSE", "TA/RA Funding", "Resume Audit", "Masters"],
    slots: [
      { date: "2026-12-20", time: "20:00" },
    ],
  },
  {
    id: "tufts-ug-1",
    name: "Diya Chatterjee",
    track: "Universities",
    institution: "Tufts",
    region: "United States",
    degree: "Bachelors",
    category: "IR & Design",
    cohort: "Class of 2028 · IR + SMFA",
    headline: "Combining Tufts IR with SMFA studio art — portfolio pacing and Why Us essays",
    fee: 2200,
    rating: 97,
    sessions: 118,
    color: "#3e8ede",
    badges: ["Tufts", "Dual Degree", "Why Us Essay", "Bachelors"],
    slots: [
      { date: "2026-12-22", time: "17:30" },
    ],
  },
  {
    id: "emory-ug-1",
    name: "Nikhil Verma",
    track: "Universities",
    institution: "Emory",
    region: "United States",
    degree: "Bachelors",
    category: "Business & Health",
    cohort: "Goizueta BBA '28",
    headline: "Emory & Goizueta pre-business track — Atlanta internship pipeline vs cost",
    fee: 2000,
    rating: 96,
    sessions: 109,
    color: "#012169",
    badges: ["Emory Goizueta", "BBA", "Merit Aid", "Bachelors"],
    slots: [
      { date: "2026-12-23", time: "18:30" },
    ],
  },
  {
    id: "oxbridge-ug-1",
    name: "Aarav Kapoor",
    track: "Universities",
    institution: "Oxbridge (Oxford)",
    region: "United Kingdom",
    degree: "Bachelors",
    category: "Law & PPE",
    cohort: "PPE '27 · Oxford",
    headline: "3-year UK degree savings vs US 4-year tuition — LNAT, written work, and tutorial mocks",
    fee: 2900,
    rating: 99,
    sessions: 276,
    color: "#002147",
    badges: ["Oxford PPE", "UCAS", "Tutorial Mock", "Bachelors"],
    slots: [
      { date: "2026-12-20", time: "17:00" },
      { date: "2026-12-22", time: "19:00" },
    ],
  },
  {
    id: "insead-mba-1",
    name: "Niharika Joshi",
    track: "Universities",
    institution: "INSEAD",
    region: "Europe",
    degree: "MBA",
    category: "MBA & Consulting",
    cohort: "MBA '27 · Fontainebleau/SG",
    headline: "10-month MBA math: opportunity cost, alumni network, and MBB recruiting reality",
    fee: 3600,
    rating: 98,
    sessions: 221,
    color: "#00664f",
    badges: ["INSEAD MBA", "10-Month ROI", "Video Essays", "MBA"],
    slots: [
      { date: "2026-12-21", time: "19:00" },
    ],
  },
  {
    id: "ie-mim-1",
    name: "Vikramaditya Nair",
    track: "Universities",
    institution: "IE Business School (Spain)",
    region: "Europe",
    degree: "Masters",
    category: "Business & Tech",
    cohort: "Master in Management '27",
    headline: "Madrid tech/finance scene, visa timelines, and comparing IE vs UK MiM offers",
    fee: 1900,
    rating: 96,
    sessions: 134,
    color: "#1e3a8a",
    badges: ["IE Spain", "MiM", "EU Visa", "Masters"],
    slots: [
      { date: "2026-12-22", time: "16:00" },
    ],
  },
  {
    id: "nus-ug-1",
    name: "Devika Malhotra",
    track: "Universities",
    institution: "NUS",
    region: "Singapore",
    degree: "Bachelors",
    category: "STEM & Computing",
    cohort: "Computing '28 · Singapore",
    headline: "Tuition Grant bond vs unbonded — why NUS is often the sharpest STEM ROI in Asia",
    fee: 1800,
    rating: 98,
    sessions: 245,
    color: "#ef7c00",
    badges: ["NUS Computing", "Tuition Grant", "ASEAN/Intl", "Bachelors"],
    slots: [
      { date: "2026-12-20", time: "18:30" },
      { date: "2026-12-23", time: "17:30" },
    ],
  },
  {
    id: "ntu-ms-1",
    name: "Pranav Kulkarni",
    track: "Universities",
    institution: "NTU",
    region: "Singapore",
    degree: "Masters",
    category: "Engineering & AI",
    cohort: "MSc AI '27 · NTU Singapore",
    headline: "NTU vs US MS debt: lab placements, Singapore PR pathways, and interview prep",
    fee: 1700,
    rating: 97,
    sessions: 152,
    color: "#181c62",
    badges: ["NTU MSc", "Singapore", "Lab Prep", "Masters"],
    slots: [
      { date: "2026-12-21", time: "17:30" },
    ],
  },
  {
    id: "ashoka-ug-1",
    name: "Tara Chatterjee",
    track: "Universities",
    institution: "Ashoka University",
    region: "India (Liberal Arts)",
    degree: "Bachelors",
    category: "Liberal Arts & Econ",
    cohort: "UG '28 · Econ & Finance",
    headline: "Ashoka vs mid-tier US admits — when staying in India with a 1-year PG diploma wins",
    fee: 1400,
    rating: 99,
    sessions: 289,
    color: "#7c3aed",
    badges: ["Ashoka", "On-the-Spot Essay", "ROI Check", "Bachelors"],
    slots: [
      { date: "2026-12-20", time: "16:00" },
      { date: "2026-12-22", time: "18:00" },
    ],
  },
  {
    id: "krea-ug-1",
    name: "Rhea Menon",
    track: "Universities",
    institution: "Krea University",
    region: "India (Liberal Arts)",
    degree: "Bachelors",
    category: "Interdisciplinary",
    cohort: "IFMR / Krea '28",
    headline: "Capstone research, woven curriculum, and how Krea compares to Ashoka & FLAME",
    fee: 1200,
    rating: 96,
    sessions: 97,
    color: "#0f766e",
    badges: ["Krea", "Capstone", "Interview", "Bachelors"],
    slots: [
      { date: "2026-12-23", time: "16:30" },
    ],
  },
  {
    id: "flame-ug-1",
    name: "Aditya Joshi",
    track: "Universities",
    institution: "FLAME University",
    region: "India (Liberal Arts)",
    degree: "Bachelors",
    category: "Design & Humanities",
    cohort: "BA/BSc '28 · FLAME",
    headline: "Building a multi-disciplinary portfolio for FLAME and FEAT interview tips",
    fee: 1100,
    rating: 95,
    sessions: 84,
    color: "#b45309",
    badges: ["FLAME", "FEAT Prep", "Portfolio", "Bachelors"],
    slots: [
      { date: "2026-12-21", time: "15:30" },
    ],
  },

  // ================= COMPETITIONS, PROGRAMS & ENTRANCE EXAMS =================
  {
    id: "imo-1",
    name: "Siddharth Iyer",
    track: "Competitions & Exams",
    institution: "IMO Medalist",
    region: "Global / Olympiad",
    degree: "Program / Exam",
    category: "Olympiads",
    cohort: "International Math Olympiad",
    headline: "Proof-writing habits from IOQM/INMO to IMO — and how Olympiad depth reads on US apps",
    fee: 2400,
    rating: 99,
    sessions: 203,
    color: "#1d4ed8",
    badges: ["IMO", "INMO", "Proofs", "Olympiad"],
    slots: [
      { date: "2026-12-20", time: "19:30" },
      { date: "2026-12-22", time: "17:00" },
    ],
  },
  {
    id: "isef-1",
    name: "Kavya Nair",
    track: "Competitions & Exams",
    institution: "Regeneron ISEF Finalist",
    region: "Global / Research",
    degree: "Program / Exam",
    category: "Research Competitions",
    cohort: "ISEF Grand Awardee",
    headline: "Turning a local problem into an ISEF-grade research paper & poster defense",
    fee: 2200,
    rating: 98,
    sessions: 175,
    color: "#0e7490",
    badges: ["ISEF", "Research Deck", "STEM Fair", "Program / Exam"],
    slots: [
      { date: "2026-12-21", time: "18:30" },
    ],
  },
  {
    id: "rsi-1",
    name: "Arjun Sengupta",
    track: "Competitions & Exams",
    institution: "RSI (MIT)",
    region: "United States",
    degree: "Program / Exam",
    category: "Summer Programs",
    cohort: "Research Science Institute",
    headline: "RSI application breakdown: mentor outreach, technical essays, and avoiding fluff",
    fee: 2600,
    rating: 99,
    sessions: 148,
    color: "#28328c",
    badges: ["RSI", "MIT Summer", "Research", "Program / Exam"],
    slots: [
      { date: "2026-12-22", time: "20:00" },
    ],
  },
  {
    id: "yygs-1",
    name: "Meghna Kulkarni",
    track: "Competitions & Exams",
    institution: "YYGS (Yale)",
    region: "United States",
    degree: "Program / Exam",
    category: "Summer Programs",
    cohort: "Yale Young Global Scholars",
    headline: "PLE vs SGC tracks, financial aid for YYGS, and getting real LORs from teachers",
    fee: 1500,
    rating: 98,
    sessions: 230,
    color: "#00356b",
    badges: ["YYGS", "Yale Summer", "Essays", "Program / Exam"],
    slots: [
      { date: "2026-12-20", time: "17:30" },
      { date: "2026-12-23", time: "16:00" },
    ],
  },
  {
    id: "sat-1",
    name: "Nandini Bansal",
    track: "Competitions & Exams",
    institution: "Digital SAT 1580+",
    region: "Global / Exams",
    degree: "Program / Exam",
    category: "Entrance Exams",
    cohort: "1590 Composite · Verified",
    headline: "Desmos traps, RW pacing, and when to stop retaking SAT vs focusing on essays",
    fee: 1200,
    rating: 97,
    sessions: 340,
    color: "#047857",
    badges: ["SAT 1590", "Test Strategy", "Pacing", "Program / Exam"],
    slots: [
      { date: "2026-12-21", time: "16:00" },
      { date: "2026-12-22", time: "18:00" },
    ],
  },
];

function readBookings(): any[] {
  try {
    if (!fs.existsSync(BOOKINGS_FILE)) return [];
    return JSON.parse(fs.readFileSync(BOOKINGS_FILE, "utf-8"));
  } catch {
    return [];
  }
}

function writeBookings(bookings: any[]) {
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
}

function todayYmd() {
  return new Date().toISOString().slice(0, 10);
}

app.get("/api/counsellors", (req, res) => {
  const {
    track = "",
    region = "",
    degree = "",
    cat = "",
    q = "",
    sort = "rating",
    maxFee = "",
    minExp = "",
    today = "",
  } = req.query as Record<string, string>;

  const bookings = readBookings();
  const todayStr = todayYmd();

  let result = MENTORS.map((m) => {
    const taken = new Set(
      bookings
        .filter((b) => b.mentorId === m.id || b.counsellorId === m.id)
        .map((b) => `${b.date}|${b.time}`)
    );
    const available: Slot[] = m.slots.filter(
      (s) => !taken.has(`${s.date}|${s.time}`)
    );
    return { ...m, next: available[0] ?? null };
  });

  if (track) {
    result = result.filter((m) => m.track.toLowerCase() === track.toLowerCase());
  }
  if (region) {
    result = result.filter((m) => m.region.toLowerCase() === region.toLowerCase());
  }
  if (degree) {
    result = result.filter((m) => m.degree.toLowerCase() === degree.toLowerCase());
  }
  if (cat) {
    result = result.filter((m) => m.category.toLowerCase() === cat.toLowerCase());
  }
  if (maxFee) {
    result = result.filter((m) => m.fee <= Number(maxFee));
  }
  if (today === "true" || today === "1") {
    result = result.filter((m) => m.next && m.next.date === todayStr);
  }
  if (q.trim()) {
    const terms = q.toLowerCase().trim().split(/\s+/);
    result = result.filter((m) => {
      const hay = [
        m.name,
        m.institution,
        m.region,
        m.degree,
        m.category,
        m.cohort,
        m.headline,
        ...m.badges,
      ]
        .join(" ")
        .toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }

  if (sort === "fee") result.sort((a, b) => a.fee - b.fee);
  else if (sort === "sessions") result.sort((a, b) => b.sessions - a.sessions);
  else result.sort((a, b) => b.rating - a.rating);

  res.json(result);
});

app.get("/api/counsellors/:id/slots", (req, res) => {
  const m = MENTORS.find((x) => x.id === req.params.id);
  if (!m) return res.status(404).json({ error: "Peer mentor not found" });

  const bookings = readBookings();
  const taken = new Set(
    bookings
      .filter((b) => b.mentorId === m.id || b.counsellorId === m.id)
      .map((b) => `${b.date}|${b.time}`)
  );

  res.json(
    m.slots.map((s) => ({
      ...s,
      booked: taken.has(`${s.date}|${s.time}`),
    }))
  );
});

app.post("/api/bookings", (req, res) => {
  const { mentorId, counsellorId, date, time, name, email, phone, notes } = req.body || {};
  const targetId = mentorId || counsellorId;
  if (!targetId || !date || !time || !name) {
    return res.status(400).json({ error: "Missing required booking fields" });
  }

  const bookings = readBookings();
  const booking = {
    id: `bk-${Date.now()}`,
    mentorId: targetId,
    date,
    time,
    name,
    email: email || "",
    phone: phone || "",
    notes: notes || "",
    createdAt: new Date().toISOString(),
  };

  bookings.push(booking);
  writeBookings(bookings);
  res.status(201).json(booking);
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`PeerPath Connect server listening on http://localhost:${PORT}`);
});
