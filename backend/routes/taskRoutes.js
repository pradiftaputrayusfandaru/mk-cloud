const express = require("express");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

// GET /tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { id: "asc" },
    });
    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil data" });
  }
});

// POST /tasks
router.post("/", async (req, res) => {
  const { title, description } = req.body;

  try {
    const task = await prisma.task.create({
      data: { title, description },
    });
    res.status(201).json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal menambah data" });
  }
});

// PUT /tasks/:id
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, description } = req.body;

  try {
    const task = await prisma.task.update({
      where: { id },
      data: { title, description },
    });
    res.json(task);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }
    console.error(error);
    res.status(500).json({ message: "Update gagal" });
  }
});

// DELETE /tasks/:id
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);

  try {
    await prisma.task.delete({ where: { id } });
    res.json({ message: "Task dihapus" });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }
    console.error(error);
    res.status(500).json({ message: "Hapus gagal" });
  }
});

module.exports = router;
