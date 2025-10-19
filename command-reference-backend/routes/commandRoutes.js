import express from "express";
import Command from "../models/Command.js";

const router = express.Router();

// GET all commands
router.get("/", async (req, res) => {
  try {
    const commands = await Command.find();
    res.json(commands);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single command
router.get("/:id", async (req, res) => {
  try {
    const command = await Command.findById(req.params.id);
    if (!command) return res.status(404).json({ message: "Command not found" });
    res.json(command);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE command
router.post("/", async (req, res) => {
  try {
    const { command, category, description, example } = req.body;
    const newCommand = await Command.create({ command, category, description, example });
    res.status(201).json(newCommand);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// UPDATE command
router.put("/:id", async (req, res) => {
  try {
    const updated = await Command.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Command not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE command
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Command.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Command not found" });
    res.json({ message: "Command deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
