import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import chatRouter from "./routes/chat";
import ingestRouter from "./routes/ingest";
import leadRouter from "./routes/lead";
import bookingRouter from "./routes/booking";
import messagesRouter from "./routes/messages";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3001;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api/chat", chatRouter);
app.use("/api/ingest", ingestRouter);
app.use("/api/leads", leadRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/messages", messagesRouter);

const clientDist = path.resolve(__dirname, "..", "dist");
app.use(express.static(clientDist));
app.get("*", (_req, res) => {
  res.sendFile(path.join(clientDist, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Horizon Estate API running on http://0.0.0.0:${PORT}`);
});
