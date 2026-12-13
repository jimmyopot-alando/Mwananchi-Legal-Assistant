import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {
  const { message } = req.body;

  res.json({
    answer: `You asked: ${message}. To register a business in Kenya, visit eCitizen and complete the business registration process.`,
  });
});

export default router;