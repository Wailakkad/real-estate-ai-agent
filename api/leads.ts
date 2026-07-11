import { VercelRequest, VercelResponse } from "@vercel/node";
import { supabase } from "../server/lib/supabase";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const { name, email, phone, notes } = req.body;
    if (!name || !email) {
      res.status(400).json({ error: "name and email are required" });
      return;
    }

    const { data, error } = await supabase
      .from("leads")
      .insert({ name, email, phone, notes, source: "ai-concierge" })
      .select()
      .single();

    if (error) {
      console.error("Lead insert error:", error);
      res.status(500).json({ error: error.message });
      return;
    }

    res.json({ message: "Lead saved", lead: data });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
