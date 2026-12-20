export interface Slot {
  date: string;
  time: string;
  booked?: boolean;
}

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
  next: Slot | null;
}

export interface Filters {
  track: string;
  region: string;
  degree: string;
  cat: string;
  q: string;
  sort: string;
  maxFee: string;
  today: boolean;
}
