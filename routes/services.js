const express = require("express");
const router = express.Router();
const { readDB } = require("../db");

router.get("/", (req, res) => {
  const db = readDB();
  res.json(db.services);
});

module.exports = router;
