import { VercelRequest, VercelResponse } from "@vercel/node";
import { supabase } from "../server/lib/supabase";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method === "POST") {
      const { session_id, role, content } = req.body;
      if (!session_id || !role || !content) {
        res.status(400).json({ error: "session_id, role, and content are required" });
        return;
      }

      const { data, error } = await supabase
        .from("chat_messages")
        .insert({ session_id, role, content })
        .select()
        .single();

      if (error) {
        console.error("Message insert error:", error);
        res.status(500).json({ error: error.message });
        return;
      }

      res.json({ message: "Message saved", msg: data });
      return;
    }

    if (req.method === "GET") {
      const session_id = req.query.session_id as string;
      if (!session_id) {
        res.status(400).json({ error: "session_id query param is required" });
        return;
      }

      const { data, error } = await supabase
        .from("chat_messages")
        .select("*")
        .eq("session_id", session_id)
        .order("created_at", { ascending: true });

      if (error) {
        res.status(500).json({ error: error.message });
        return;
      }

      res.json({ messages: data });
      return;
    }

    res.status(405).json({ error: "Method not allowed" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
