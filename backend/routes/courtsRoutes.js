import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
  res.json([
    {
      name: "Kisumu Law Courts",
      location: "Kisumu",
      jurisdiction: "High Court",
    },
    {
      name: "Siaya Law Courts",
      location: "Siaya",
      jurisdiction: "Magistrate Court",
    },
    {
      name: "Milimani Law Courts",
      location: "Nairobi",
      jurisdiction: "Commercial Division",
    },
  ]);
});

export default router;