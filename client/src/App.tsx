import { useEffect, useState } from "react";
import { fmtDay, fmtTime, getMentors, ymd } from "./api";
import { Filters, PeerMentor } from "./types";
import BookingModal from "./BookingModal";

const REGIONS = [
  "United States",
  "United Kingdom",
  "Europe",
  "Singapore",
  "India (Liberal Arts)",
  "Global / Olympiad",
  "Global / Research",
  "Global / Exams",
];

const TILES = [
  { cat: "STEM & CS", icon: "💻", sub: "MIT, Stanford, NUS, NTU" },
  { cat: "Liberal Arts & Econ", icon: "📚", sub: "Harvard, Yale, Ashoka, Krea" },
  { cat: "MBA & Finance", icon: "📊", sub: "Wharton, INSEAD, IE Spain" },
  { cat: "Olympiads", icon: "🧮", sub: "IMO, INMO, math proofs" },
  { cat: "Summer Programs", icon: "🔬", sub: "RSI, YYGS, research" },
  { cat: "Entrance Exams", icon: "📝", sub: "SAT 1580+, pacing & ROI" },
];

const initials = (n: string) =>
  (n || "")
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

const init: Filters = {
  track: "",
  region: "",
  degree: "",
  cat: "",
  q: "",
  sort: "rating",
  maxFee: "",
  today: false,
};

function Radio({
  name,
  value,
  set,
  opts,
}: {
  name: string;
  value: string;
  set: (v: string) => void;
  opts: [string, string][];
}) {
  return (
    <>
      {opts.map(([v, l]) => (
        <label className="opt" key={v}>
          <input type="radio" name={name} checked={value === v} onChange={() => set(v)} />
          <span>{l}</span>
        </label>
      ))}
    </>
  );
}

export default function App() {
  const [f, setF] = useState<Filters>(init);
  const [list, setList] = useState<PeerMentor[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [sel, setSel] = useState<PeerMentor | null>(null);
  const up = (p: Partial<Filters>) => setF((x) => ({ ...x, ...p }));

  useEffect(() => {
    const t = setTimeout(() => {
      getMentors(f)
        .then((d) => {
          setList(Array.isArray(d) ? d : []);
          setState("ready");
        })
        .catch(() => setState("error"));
    }, 180);
    return () => clearTimeout(t);
  }, [f]);

  const todayStr = ymd(new Date());
  const goCat = (cat: string) => {
    up({ cat: f.cat === cat ? "" : cat });
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="top-bar">
        <div className="wrap">
          Made by <b>Olivia</b> · 7+ years in college essay guidance | GCC Certified Career Counselor | Content Specialist @The Red Pen
        </div>
      </div>

      <header className="nav">
        <div className="wrap nav-in">
          <div className="logo">
            <span className="mark">P</span>
            <span className="brand">
              Peer<b>Connect</b>
            </span>
          </div>
          <nav>
            <a href="#results">Peer directory</a>
            <a href="#results" className="pill">
              Talk to admits
            </a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <span className="kicker">Not counsellors · Verified admits & winners</span>
          <h1>Make decisions wisely before spending $100k+ on higher education abroad</h1>
          <p>
            1-on-1 reality checks with students at MIT, Stanford, Harvard, Wharton, Oxbridge, INSEAD,
            IE Spain, NUS, NTU, Ashoka, Krea, FLAME — plus IMO, ISEF, RSI, YYGS & SAT scorers.
          </p>
          <div className="search">
            <select
              value={f.region}
              onChange={(e) => up({ region: e.target.value })}
              aria-label="Destination or track"
            >
              <option value="">All destinations & tracks</option>
              {REGIONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <input
              value={f.q}
              onChange={(e) => up({ q: e.target.value })}
              placeholder="Search MIT, INSEAD, Ashoka, IMO, ISEF, RSI, YYGS, SAT, MBA..."
              aria-label="Search"
            />
            <button onClick={() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" })}>
              Search
            </button>
          </div>
        </div>
      </section>

      <section className="wrap tiles">
        {TILES.map((t) => (
          <button
            key={t.cat}
            className={"tile" + (f.cat === t.cat ? " on" : "")}
            onClick={() => goCat(t.cat)}
          >
            <span className="ico">{t.icon}</span>
            <b>{t.cat}</b>
            <small>{t.sub}</small>
          </button>
        ))}
      </section>

      <main className="wrap results" id="results">
        <aside className="filters">
          <div className="fh">
            <b>Filters</b>
            <button onClick={() => setF(init)}>Clear all</button>
          </div>

          <fieldset>
            <legend>Pathway</legend>
            <Radio
              name="track"
              value={f.track}
              set={(v) => up({ track: v })}
              opts={[
                ["", "All"],
                ["Universities", "Universities"],
                ["Competitions & Exams", "Competitions & Exams"],
              ]}
            />
          </fieldset>

          <fieldset>
            <legend>Degree / Format</legend>
            <Radio
              name="degree"
              value={f.degree}
              set={(v) => up({ degree: v })}
              opts={[
                ["", "All"],
                ["Bachelors", "Bachelors (UG)"],
                ["Masters", "Masters (MS / MiM)"],
                ["MBA", "MBA"],
                ["Program / Exam", "Olympiads, RSI/YYGS & SAT"],
              ]}
            />
          </fieldset>

          <fieldset>
            <legend>Sort by</legend>
            <Radio
              name="sort"
              value={f.sort}
              set={(v) => up({ sort: v })}
              opts={[
                ["rating", "Highest rated"],
                ["fee", "Lowest fee"],
                ["sessions", "Most peer calls"],
              ]}
            />
          </fieldset>

          <fieldset>
            <legend>Session fee</legend>
            <Radio
              name="maxFee"
              value={f.maxFee}
              set={(v) => up({ maxFee: v })}
              opts={[
                ["", "Any"],
                ["1500", "Up to ₹1,500"],
                ["2500", "Up to ₹2,500"],
                ["4000", "Up to ₹4,000"],
              ]}
            />
          </fieldset>

          <fieldset>
            <legend>Availability</legend>
            <label className="opt">
              <input type="checkbox" checked={f.today} onChange={(e) => up({ today: e.target.checked })} />
              <span>Available today</span>
            </label>
          </fieldset>
        </aside>

        <section>
          <h2 className="rh">
            {state === "ready" ? `${list.length} peer mentor${list.length === 1 ? "" : "s"}` : "Peer mentors"}
            {f.cat ? ` · ${f.cat}` : ""}
            {f.region ? ` · ${f.region}` : ""}
          </h2>
          <p className="muted trust">
            ✔ Admitted students & winners (not commission counsellors) · Honest ROI & debt breakdowns · Instant slots
          </p>

          {state === "error" && (
            <p className="note">
              Can’t reach
