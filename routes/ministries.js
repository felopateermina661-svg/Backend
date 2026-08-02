const express = require("express");
const router = express.Router();
const { readDB } = require("../db");

router.get("/", (req, res) => {
  const db = readDB();
  res.json({
    committee: db.committee,
    maestro: db.maestro,
    choirs: db.choirs,
  });
});

module.exports = router;
