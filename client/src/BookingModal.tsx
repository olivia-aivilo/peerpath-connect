import { useEffect, useState } from "react";
import { createBooking, fmtDay, fmtTime, getSlots } from "./api";
import { PeerMentor, Slot } from "./types";

export default function BookingModal({ mentor, onClose }: { mentor: PeerMentor; onClose: () => void }) {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selected, setSelected] = useState<Slot | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [err, setErr] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    getSlots(mentor.id)
      .then((list) => {
        setSlots(list);
        const firstOpen = list.find((s) => !s.booked) || null;
        setSelected(firstOpen);
      })
      .catch(() => setErr("Could not load available peer slots."));
  }, [mentor.id]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return setErr("Pick an open time slot.");
    if (!name.trim()) return setErr("Enter your name.");
    setErr("");
    setSubmitting(true);
    try {
      await createBooking({
        mentorId: mentor.id,
        date: selected.date,
        time: selected.time,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        notes: notes.trim(),
      });
      setDone(true);
    } catch (ex: any) {
      setErr(ex.message || "Could not confirm session.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
        {done && selected ? (
          <div className="done">
            <div className="big">✓</div>
            <h2>Peer call reserved</h2>
            <p className="muted">
              1-on-1 reality-check call with <b>{mentor.name}</b> ({mentor.institution}) on{" "}
              <b>{fmtDay(selected.date)}</b> at <b>{fmtTime(selected.time)}</b>.
            </p>
            <p className="muted">Session fee: ₹{mentor.fee.toLocaleString("en-IN")} · Saved to server/bookings.json</p>
            <button className="book" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <h2>Book a peer call with {mentor.name}</h2>
            <p className="muted">
              {mentor.institution} · {mentor.region} · {mentor.degree} · ₹{mentor.fee.toLocaleString("en-IN")}
            </p>

            <p className="gl">Select an open slot</p>
            <div className="slots">
              {slots.map((s) => {
                const isOn = selected?.date === s.date && selected?.time === s.time;
                return (
                  <button
                    type="button"
                    key={`${s.date}-${s.time}`}
                    className={isOn ? "on" : ""}
                    disabled={s.booked}
                    onClick={() => setSelected(s)}
                  >
                    {fmtDay(s.date)} · {fmtTime(s.time)}
                  </button>
                );
              })}
            </div>

            <form onSubmit={onSubmit}>
              <label>
                Your name *
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aarohi Sharma" />
              </label>
              <label>
                Email
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </label>
              <label>
                WhatsApp / Phone
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98XXX XXXXX" />
              </label>
              <label>
                What decision are you weighing before spending $Xk?
                <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Comparing NUS Computing vs US MS CS debt, or asking about IMO/ISEF framing" />
              </label>
              {err && <p className="err">{err}</p>}
              <button className="book full" disabled={submitting || !selected}>
                {submitting ? "Confirming..." : `Confirm peer call · Pay ₹${mentor.fee.toLocaleString("en-IN")}`}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
