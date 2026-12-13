import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
  res.json([
    {
      name: "Business Registration",
      category: "Business",
      amount: 1500,
    },
    {
      name: "Employment Dispute Filing",
      category: "Labour",
      amount: 2500,
    },
    {
      name: "Land Case Filing",
      category: "Property",
      amount: 5000,
    },
  ]);
});

export default router;