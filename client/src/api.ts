import { Filters, PeerMentor, Slot } from "./types";

const API_BASE = "https://college-connect-zin5.onrender.com";

export function ymd(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function fmtDay(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function fmtTime(timeStr: string): string {
  if (!timeStr) return "";
  const [h, m] = timeStr.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return timeStr;
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}

function normalizeMentor(raw: any): PeerMentor {
  const exams = Array.isArray(raw?.exams)
    ? raw.exams
    : Array.isArray(raw?.tags)
      ? raw.tags
      : [];
  const slots = Array.isArray(raw?.slots) ? raw.slots : [];

  return {
    ...raw,
    id: String(raw?.id ?? ""),
    name: String(raw?.name ?? ""),
    title: String(raw?.title ?? ""),
    category: String(raw?.category ?? ""),
    city: String(raw?.city ?? ""),
    office: String(raw?.office ?? ""),
    experience: Number(raw?.experience ?? 0),
    fee: Number(raw?.fee ?? 0),
    rating: Number(raw?.rating ?? 0),
    stories: Number(raw?.stories ?? 0),
    color: String(raw?.color ?? "#1d4ed8"),
    exams,
    slots,
    next: raw?.next ?? slots[0] ?? null,
  } as PeerMentor;
}

export async function getMentors(f: Filters): Promise<PeerMentor[]> {
  const params = new URLSearchParams();
  if (f.track) params.set("track", f.track);
  if (f.region) params.set("region", f.region);
  if (f.degree) params.set("degree", f.degree);
  if (f.cat) params.set("cat", f.cat);
  if (f.q.trim()) params.set("q", f.q.trim());
  if (f.sort) params.set("sort", f.sort);
  if (f.maxFee) params.set("maxFee", f.maxFee);
  if (f.today) params.set("today", "true");

  const res = await fetch(`${API_BASE}/api/counsellors?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to load peer mentors");

  const data = await res.json();
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.counsellors)
      ? data.counsellors
      : Array.isArray(data?.mentors)
        ? data.mentors
        : Array.isArray(data?.data)
          ? data.data
          : [];

  return list.map(normalizeMentor);
}

export async function getSlots(mentorId: string): Promise<Slot[]> {
  const res = await fetch(
    `${API_BASE}/api/counsellors/${encodeURIComponent(mentorId)}/slots`
  );
  if (!res.ok) throw new Error("Failed to load slots");

  const data = await res.json();
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.slots)) return data.slots;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

export async function createBooking(payload: {
  mentorId: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
