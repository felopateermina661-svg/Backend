require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const newsRouter = require("./routes/news");
const massesRouter = require("./routes/masses");
const servicesRouter = require("./routes/services");
const ministriesRouter = require("./routes/ministries");
const authRouter = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "السيرفر شغال تمام 🙌" });
});

app.use("/api/auth", authRouter);
app.use("/api/news", newsRouter);
app.use("/api/masses", massesRouter);
app.use("/api/services", servicesRouter);
app.use("/api/ministries", ministriesRouter);

// Error handler عام — لو حصل أي خطأ (زي فشل رفع صورة) هيرجع
// JSON مفهوم بدل صفحة HTML اللي كانت بتكسر res.json() في الفرونت اند
app.use((err, req, res, next) => {
  console.error("❌ خطأ في السيرفر:", err.message);
  res.status(500).json({ error: err.message || "حصل خطأ في السيرفر" });
});

app.use((req, res) => {
  res.status(404).json({ error: "المسار غير موجود" });
});

app.listen(PORT, () => {
  console.log(`✅ السيرفر شغال على http://localhost:${PORT}`);
  console.log(`   جرّب: http://localhost:${PORT}/api/health`);
});
