require("dotenv").config();
const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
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
  try {
    const { title, description } = req.body;
    const task = await prisma.task.create({
      data: { title, description },
    });
    res.status(201).json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal menyimpan data" });
  }
});

// PUT /tasks/:id - UPDATE DATA
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, completed } = req.body;

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "ID tidak valid"
    });
  }

  try {
    const task = await prisma.task.update({
      where: {
        id: id
      },
      data: {
        title: title,
        completed: completed
      }
    });

    res.json(task);

  } catch (error) {
    console.error(error);

    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Data task tidak ditemukan"
      });
    }

    res.status(500).json({
      message: "Update gagal"
    });
  }
});

module.exports = router;
