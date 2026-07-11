const NVIDIA_BASE = "https://integrate.api.nvidia.com/v1";

const TYPE_PREFIX = {
  passage: "passage: ",
  query: "query: ",
} as const;

export async function getEmbedding(
  text: string,
  type: "passage" | "query" = "passage"
): Promise<number[]> {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    throw new Error("NVIDIA_API_KEY not set");
  }

  const prefixed = `${TYPE_PREFIX[type]}${text}`;

  const res = await fetch(`${NVIDIA_BASE}/embeddings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "nvidia/nv-embedqa-e5-v5",
      input: prefixed,
      input_type: type,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`NVIDIA embedding error: ${err}`);
  }

  const data = await res.json();
  return data.data[0].embedding;
}
