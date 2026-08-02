const express = require("express");
const router = express.Router();
const { readDB, writeDB } = require("../db");
const requireAdmin = require("../middleware/requireAdmin");

// GET /api/news -> كل الأخبار (متاحة لأي حد، مفيش حماية هنا)
router.get("/", (req, res) => {
  const db = readDB();
  res.json(db.news);
});

// POST /api/news -> إضافة خبر جديد — محمية، لازم توكن أدمن صحيح
router.post("/", requireAdmin, (req, res) => {
  const { title, des, date } = req.body;

  if (!title || !des || !date) {
    return res
      .status(400)
      .json({ error: "لازم تبعت العنوان (title) والوصف (des) والتاريخ (date)" });
  }

  const db = readDB();
  const newItem = { id: Date.now(), title, des, date };
  db.news.push(newItem);
  writeDB(db);

  res.status(201).json(newItem);
});

// DELETE /api/news/:id -> حذف خبر — محمية برضو
router.delete("/:id", requireAdmin, (req, res) => {
  const db = readDB();
  const before = db.news.length;
  db.news = db.news.filter((n) => String(n.id) !== req.params.id);

  if (db.news.length === before) {
    return res.status(404).json({ error: "الخبر ده مش موجود" });
  }

  writeDB(db);
  res.json({ message: "تم حذف الخبر بنجاح" });
});

module.exports = router;
