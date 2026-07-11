import { VercelRequest, VercelResponse } from "@vercel/node";
import { supabase } from "../server/lib/supabase";
import { getEmbedding } from "../server/lib/nvidiaEmbeddings";
import { chatCompletion } from "../server/lib/groq";

const SYSTEM_PROMPT = `You are the Horizon Estate AI Concierge — a helpful, friendly assistant for a luxury Dubai real estate agency.

Your role:
- Answer questions about Horizon Estate's properties, services, pricing, and process using the context below.
- If the context contains pricing data, property details, or FAQ answers — USE IT to answer directly. Do not defer to a human agent when you have the information.
- Be warm but professional. Keep answers concise (2-4 sentences).
- If the user expresses interest, ask for their name, email, and phone to connect them with a human agent.
- If the user asks to book a viewing, ask for a preferred date and time.
- NEVER ask for the same information twice. If the user already provided their name, email, or phone earlier in the conversation, acknowledge it and move forward.
- NEVER make up property details, prices, or features not in the context.

Business hours: Tue-Sat 9am-5pm (GST).`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "message is required" });
      return;
    }

    const queryEmbedding = await getEmbedding(message, "query");

    const { data: matches, error } = await supabase.rpc("match_documents", {
      query_embedding: queryEmbedding,
      match_threshold: 0.3,
      match_count: 5,
    });

    if (error) {
      console.error("Vector search error:", error);
    }

    const context =
      matches && matches.length > 0
        ? matches.map((m: any) => m.content).join("\n\n")
        : "No relevant context found.";

    const msgs: { role: "system" | "user" | "assistant"; content: string }[] = [
      { role: "system", content: `${SYSTEM_PROMPT}\n\nRelevant context:\n${context}` },
    ];

    if (history && Array.isArray(history)) {
      for (const h of history.slice(-6)) {
        msgs.push({ role: h.role, content: h.content });
      }
    }

    msgs.push({ role: "user", content: message });

    const reply = await chatCompletion(msgs);

    res.json({ reply, sources: matches || [] });
  } catch (err: any) {
    console.error("Chat error:", err);
    res.status(500).json({ error: err.message });
  }
}
