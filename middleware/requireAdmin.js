const jwt = require("jsonwebtoken");

// بيتأكد إن فيه توكن صحيح قبل ما يسمح بأي تعديل (إضافة أو حذف)
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "لازم تسجل دخول الأول" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "الجلسة انتهت، سجّل دخول تاني" });
  }
}

module.exports = requireAdmin;
