import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    // Determine reasoning task
    let task = "analysis";

    const lower = message.toLowerCase();

    if (
      lower.includes("draft") ||
      lower.includes("petition") ||
      lower.includes("contract") ||
      lower.includes("agreement") ||
      lower.includes("letter")
    ) {
      task = "draft";
    } else if (
      lower.includes("compliance") ||
      lower.includes("audit") ||
      lower.includes("fraud") ||
      lower.includes("corruption") ||
      lower.includes("ethics")
    ) {
      task = "compliance";
    }

    const response = await axios.post(
      "https://mwananchi-reasoning.onrender.com/reason",
      {
        text: message,
        task,
      }
    );

    const result = response.data.result;

    let answer = "";

    if (task === "analysis") {
      answer = `
Summary:
${result.summary}

Keywords:
${result.keywords.join(", ")}

Entities:
${result.entities.join(", ")}
      `;
    }

    if (task === "compliance") {
      answer = `
Compliance Status:
${result.compliant ? "Compliant" : "Issues Found"}

Sensitive Terms:
${result.sensitive_terms.join(", ") || "None"}

Bias Flags:
${result.bias_flags.join(", ") || "None"}

Ethics Flags:
${result.ethics_flags.join(", ") || "None"}
      `;
    }

    if (task === "draft") {
      answer = `
Document Type:
${result.type}

${result.content}
      `;
    }

    res.json({
      answer: answer.trim(),
      task,
    });
  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      answer: "Reasoning AI service is currently unavailable.",
    });
  }
});

export default router;