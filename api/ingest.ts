import { VercelRequest, VercelResponse } from "@vercel/node";
import { supabase } from "../server/lib/supabase";
import { getEmbedding } from "../server/lib/nvidiaEmbeddings";
import { splitTextIntoChunks } from "../server/lib/textSplitter";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const adminKey = req.headers["x-admin-key"];
    if (adminKey !== process.env.ADMIN_INGEST_KEY) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const { content, source, category } = req.body;
    if (!content) {
      res.status(400).json({ error: "content is required" });
      return;
    }

    const chunks = splitTextIntoChunks(content);
    const results: { chunk: string; ok: boolean; error?: string }[] = [];

    for (const chunk of chunks) {
      try {
        const embedding = await getEmbedding(chunk, "passage");
        const { error } = await supabase.from("documents").insert({
          content: chunk,
          embedding,
          source: source || "manual",
          category: category || "general",
          metadata: {},
        });

        results.push({ chunk: chunk.slice(0, 60), ok: !error, error: error?.message });
      } catch (err: any) {
        results.push({ chunk: chunk.slice(0, 60), ok: false, error: err.message });
      }
    }

    const failed = results.filter((r) => !r.ok);
    if (failed.length > 0) {
      console.error("Ingest failures:", failed);
    }

    res.json({
      message: `Ingested ${results.length} chunk(s)`,
      results,
    });
  } catch (err: any) {
    console.error("Ingest error:", err);
    res.status(500).json({ error: err.message });
  }
}
