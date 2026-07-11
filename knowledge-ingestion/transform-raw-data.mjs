import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAW_PATH = path.join(__dirname, "raw-data.json");
const KB_PATH = path.join(__dirname, "knowledge-base.json");

const raw = JSON.parse(fs.readFileSync(RAW_PATH, "utf8"));
const existing = JSON.parse(fs.readFileSync(KB_PATH, "utf8"));

const generated = [];

// --- Properties / Listings ---
function genListing(p) {
  const parts = [];
  if (p.title) parts.push(`Property: ${p.title}`);
  parts.push(`Type: ${p.beds || "?"}-bedroom ${p.baths || "?"}-bathroom ${p.area ? p.area + " m² " : ""}luxury property`);
  if (p.price) parts.push(`Price: ${p.price}`);
  if (p.location) parts.push(`Location: ${p.location}`);
  if (p.description) parts.push(`Description: ${p.description}`);
  if (p.features && Array.isArray(p.features) && p.features.length > 0)
    parts.push(`Features: ${p.features.join(", ")}`);
  if (p.type) parts.push(`Status: ${p.type}`);
  parts.push("Viewings by appointment. Contact Horizon Estate for more details.");
  return parts.join(". ") + ".";
}

const propArr = raw.properties;
if (Array.isArray(propArr)) {
  for (const p of propArr) {
    generated.push({
      category: "listings",
      source: "properties",
      content: genListing(p),
    });
  }
}

// --- Testimonials / Clients ---
function genTestimonial(t) {
  const name = t.name || "One client";
  const role = t.role ? `, a ${t.role}` : "";
  const quote = t.quote ? ` said: "${t.quote}"` : " shared a positive experience with Horizon Estate.";
  return `${name}${role}${quote} Their story reflects the trusted, transparent service Horizon Estate provides to every client.`;
}

const testimonialArr = raw.testimonials;
if (Array.isArray(testimonialArr)) {
  for (const t of testimonialArr) {
    generated.push({
      category: "trust",
      source: "testimonials",
      content: genTestimonial(t),
    });
  }
}

// --- Journal / Articles ---
function genJournal(a) {
  const title = a.title || "An article";
  const desc = a.description ? `: ${a.description}` : " covering real estate and property insights.";
  return `"${title}"${desc} This article is available on the Horizon Estate Property Journal.`;
}

const journalArr = raw.journal;
if (Array.isArray(journalArr)) {
  for (const a of journalArr) {
    generated.push({
      category: "insights",
      source: "journal",
      content: genJournal(a),
    });
  }
}

// --- Merge with deduplication ---
const existingContents = new Set(existing.map((e) => e.content));
let added = 0;

for (const entry of generated) {
  if (!existingContents.has(entry.content)) {
    existing.push(entry);
    existingContents.add(entry.content);
    added++;
  }
}

fs.writeFileSync(KB_PATH, JSON.stringify(existing, null, 2));

console.log(`Properties processed: ${propArr ? propArr.length : 0}`);
console.log(`Testimonials processed: ${testimonialArr ? testimonialArr.length : 0}`);
console.log(`Journal articles processed: ${journalArr ? journalArr.length : 0}`);
console.log(`New entries generated & added: ${added}`);
console.log(`Total entries in knowledge-base.json: ${existing.length}`);
console.log("\nFirst 3 generated entries:\n");
for (const e of generated.slice(0, 3)) {
  console.log(JSON.stringify(e, null, 2));
  console.log("");
}
