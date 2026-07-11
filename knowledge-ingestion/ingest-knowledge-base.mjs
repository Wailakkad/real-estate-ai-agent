import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ADMIN_KEY = process.env.ADMIN_KEY;
if (!ADMIN_KEY) {
  console.error("Error: ADMIN_KEY environment variable not set.");
  console.error('Usage: ADMIN_KEY="your-key" node knowledge-ingestion/ingest-knowledge-base.mjs');
  process.exit(1);
}

const entries = JSON.parse(
  fs.readFileSync(path.join(__dirname, "knowledge-base.json"), "utf8")
);

let successCount = 0;
let failCount = 0;

for (const entry of entries) {
  try {
    const res = await fetch("http://localhost:3001/api/ingest", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": ADMIN_KEY,
      },
      body: JSON.stringify(entry),
    });

    const data = await res.json();
    if (res.ok) {
      successCount++;
      console.log(`  ✓ [${successCount}] ${entry.category}/${entry.source}`);
    } else {
      failCount++;
      console.error(`  ✗ [${failCount}] ${entry.category}/${entry.source}: ${data.error}`);
    }
  } catch (err) {
    failCount++;
    console.error(`  ✗ [${failCount}] ${entry.category}/${entry.source}: ${err.message}`);
  }
}

console.log(`\nDone. ${successCount}/${entries.length} entries ingested successfully.`);
if (failCount > 0) {
  console.log(`${failCount} entries failed.`);
}
