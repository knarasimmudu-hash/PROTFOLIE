require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const messageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now }
});
const Message = mongoose.model("Message", messageSchema);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Portfolio server is running" });
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "దయచేసి అన్ని వివరాలు నమోదు చేయండి." });
    }
    const saved = await Message.create({ name, email, message });
    res.status(201).json({ message: "మీ సందేశం విజయవంతంగా పంపబడింది!", id: saved._id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "సందేశం పంపలేకపోయాము. మళ్లీ ప్రయత్నించండి." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

async function start() {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("MongoDB connected");
    } else {
      console.log("MONGODB_URI లేదు. వెబ్‌సైట్ నడుస్తుంది; contact form సేవ్ కావాలంటే MongoDB సెటప్ చేయండి.");
    }
    app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}
start();
