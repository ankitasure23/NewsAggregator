console.log("RUNNING UPDATED SERVER FILE");
import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());

const PORT = 5001;

/**
 * Test route
 */
app.get("/test", (req, res) => {
  res.status(200).json({ message: "Backend running" });
});

/**
 * Fetch raw news from API
 * Example: /api/news?category=technology
 */
app.get("/api/news", async (req, res) => {
  try {
    const category = req.query.category || "technology";

    const response = await axios.get(
      "https://gnews.io/api/v4/top-headlines",
      {
        params: {
          category,
          lang: "en",
          country: "in",
          max: 10,
          apikey: process.env.GNEWS_API_KEY
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error("Error fetching news:", error.message);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
