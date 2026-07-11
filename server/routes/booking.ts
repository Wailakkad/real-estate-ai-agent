import { Router, Request, Response } from "express";
import { supabase } from "../lib/supabase";

function parseDate(raw: string): string | null {
  const lower = raw.toLowerCase().trim();

  if (lower === "tomorrow") {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }
  if (lower === "today") {
    return new Date().toISOString().split("T")[0];
  }

  const nextMatch = lower.match(/^next\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/);
  if (nextMatch) {
    const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const target = days.indexOf(nextMatch[1]);
    const now = new Date();
    const current = now.getDay();
    let diff = target - current;
    if (diff <= 0) diff += 7;
    now.setDate(now.getDate() + diff);
    return now.toISOString().split("T")[0];
  }

  // "January 15th, 2026" or "15th of January 2026"
  const namedMatch = lower.match(
    /(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})/i
  );
  if (namedMatch) {
    const months = ["january","february","march","april","may","june","july","august","september","october","november","december"];
    const m = months.indexOf(namedMatch[1].toLowerCase()) + 1;
    const d = namedMatch[2].padStart(2, "0");
    return `${namedMatch[3]}-${String(m).padStart(2, "0")}-${d}`;
  }

  // "15th January 2026"
  const revMatch = lower.match(
    /(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?(january|february|march|april|may|june|july|august|september|october|november|december),?\s*(\d{4})/i
  );
  if (revMatch) {
    const months = ["january","february","march","april","may","june","july","august","september","october","november","december"];
    const m = months.indexOf(revMatch[2].toLowerCase()) + 1;
    return `${revMatch[3]}-${String(m).padStart(2, "0")}-${revMatch[1].padStart(2, "0")}`;
  }

  // "1/15/2026" or "15/01/2026"
  const numeric = raw.match(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{2,4})/);
  if (numeric) {
    let y = numeric[3];
    if (y.length === 2) y = "20" + y;
    return `${y}-${numeric[1].padStart(2, "0")}-${numeric[2].padStart(2, "0")}`;
  }

  return null;
}

function parseTime(raw: string): string | null {
  const s = raw.trim().toLowerCase();

  // "2pm" or "2:00pm" or "2:00 pm"
  const amPmMatch = s.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/);
  if (amPmMatch) {
    let h = parseInt(amPmMatch[1], 10);
    const m = amPmMatch[2] ? amPmMatch[2].padStart(2, "0") : "00";
    const mer = amPmMatch[3];
    if (mer === "pm" && h < 12) h += 12;
    if (mer === "am" && h === 12) h = 0;
    return `${String(h).padStart(2, "0")}:${m}:00`;
  }

  // "14:00" or "14:00:00"
  const hhmmMatch = s.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (hhmmMatch) {
    return `${hhmmMatch[1].padStart(2, "0")}:${hhmmMatch[2]}:${hhmmMatch[3] || "00"}`;
  }

  return null;
}

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    let { name, email, phone, preferred_date, preferred_time, property_interest, notes } = req.body;
    if (!name || !email || !preferred_date) {
      res.status(400).json({ error: "name, email, and preferred_date are required" });
      return;
    }

    // Convert relative/wordy dates to ISO
    const parsed = parseDate(preferred_date);
    if (!parsed) {
      res.status(400).json({ error: `Could not parse date: "${preferred_date}"` });
      return;
    }
    preferred_date = parsed;

    // Convert time strings to HH:MM:SS
    if (preferred_time) {
      const parsedTime = parseTime(preferred_time);
      if (parsedTime) preferred_time = parsedTime;
    }

    const { data, error } = await supabase
      .from("bookings")
      .insert({
        name,
        email,
        phone,
        preferred_date,
        preferred_time,
        property_interest,
        notes,
        source: "ai-concierge",
      })
      .select()
      .single();

    if (error) {
      console.error("Booking insert error:", error);
      res.status(500).json({ error: error.message });
      return;
    }

    res.json({ message: "Booking saved", booking: data });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
