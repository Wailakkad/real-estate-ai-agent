import { Router, Request, Response } from "express";
import { supabase } from "../lib/supabase";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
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
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:session_id", async (req: Request, res: Response) => {
  try {
    const { session_id } = req.params;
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
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
