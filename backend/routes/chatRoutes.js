import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await axios.post(
      "https://mwananchi-reasoning.onrender.com/reason",
      {
        text: message,
        task: "analysis",
      }
    );

    const result = response.data.result;

    res.json({
      answer: `
Summary:
${result.summary}

Keywords:
${result.keywords.join(", ")}

Entities:
${result.entities.join(", ")}
      `.trim(),
    });
  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      answer: "Reasoning AI service is currently unavailable.",
    });
  }
});

export default router;