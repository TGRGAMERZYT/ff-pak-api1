import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/ff/pk/emotes", async (req, res) => {
  const { uid } = req.body;

  if (!uid) {
    return res.status(400).json({
      status: false,
      message: "UID required"
    });
  }

  try {
    const response = await axios.post(
      process.env.UPSTREAM_URL,
      {
        uid: uid,
        region: "MEA" // ✅ Pakistan = MEA
      },
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    const data = response.data || {};

    // 🔥 MULTI-PATH PARSER (REAL FIX)
    const emotes =
      data?.AccountInfo?.EmoteInfo ||
      data?.profile?.emotes ||
      data?.data?.account?.emotes ||
      data?.data?.emotes ||
      [];

    res.json({
      status: true,
      server: "Pakistan (MEA)",
      uid,
      emotes
    });

  } catch (err) {
    res.status(500).json({
      status: false,
      message: "Live fetch failed",
      hint: "Upstream blocked / changed / invalid UID"
    });
  }
});

app.get("/", (req, res) => {
  res.send("FF PK LIVE API RUNNING");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
