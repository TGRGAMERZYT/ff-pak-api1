import express from "express";
import axios from "axios";
import cors from "cors";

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
      "https://<PRIVATE_FF_PK_ENDPOINT>", // 🔴 Pakistan server endpoint
      {
        uid: uid,
        region: "PK"
      },
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Content-Type": "application/json"
        }
      }
    );

    const emotes = response.data?.profile?.emotes || [];

    res.json({
      status: true,
      server: "Pakistan",
      uid: uid,
      emotes: emotes
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Failed to fetch live emotes (PK)"
    });
  }
});

app.get("/", (req, res) => {
  res.send("FF PAKISTAN LIVE API RUNNING");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
