import { Filters, PeerMentor, Slot } from "./types";

const API_BASE = "https://college-connect-zin5.onrender.com";
export function ymd(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function fmtDay(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function fmtTime(timeStr: string): string {
  const [h, m] = timeStr.split(":").map(Number);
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
  return res.json();
}

export async function getSlots(mentorId: string): Promise<Slot[]> {
  const res = await fetch(`${API_BASE}/api/counsellors/${encodeURIComponent(mentorId)}/slots`);
  if (!res.ok) throw new Error("Failed to load slots");
  return res.json();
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
