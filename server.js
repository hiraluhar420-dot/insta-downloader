import express from "express";
import bodyParser from "body-parser";
import { scrapeInstagram } from "./scraper.js";

const app = express();
app.use(bodyParser.json());

app.post("/download", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  try {
    const data = await scrapeInstagram(url);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
