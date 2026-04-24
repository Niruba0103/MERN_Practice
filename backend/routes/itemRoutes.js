import express from "express";
import Item from "../models/Item.js";

const router = express.Router();

console.log("itemRoutes.js module loaded");

// CREATE
router.post("/", async (req, res) => {
  try {
    console.log("POST /api/items called");
    const item = new Item(req.body);
    await item.save();
    res.json(item);
  } catch (err) {
    console.error("POST error:", err);
    res.status(500).json({ error: err.message });
  }
});

// READ
router.get("/", async (req, res) => {
  try {
    console.log("GET /api/items called");
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    console.error("GET error:", err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    console.log("DELETE /api/items/:id called with id:", req.params.id);
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error("DELETE error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;