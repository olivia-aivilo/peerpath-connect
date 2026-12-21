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

  const data: unknown = await res.json();
  const list = Array.isArray(data)
    ? data
    : Array.isArray((data as { counsellors?: unknown })?.counsellors)
      ? (data as { counsellors: unknown[] }).counsellors
      : [];

  return list.map((item) => {
    const m = (item ?? {}) as Record<string, unknown>;
    return {
      ...(m as unknown as PeerMentor),
      exams: Array.isArray(m.exams) ? m.exams : [],
      slots: Array.isArray(m.slots) ? m.slots : [],
    };
  });
}

export async function getSlots(mentorId: string): Promise<Slot[]> {
  const res = await fetch(
    `${API_BASE}/api/counsellors/${encodeURIComponent(mentorId)}/slots`
  );
  if (!res.ok) throw new Error("Failed to load slots");

  const data: unknown = await res.json();
  if (Array.isArray(data)) return data as Slot[];
  if (Array.isArray((data as { slots?: unknown })?.slots)) {
    return (data as { slots: Slot[] }).slots;
  }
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
}) {
  const res = await fetch(`${API_BASE}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Booking failed");
  }
  return res.json();
}
