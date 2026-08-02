const express = require("express");
const router =  express.Router();
const jwt = require("jsonwebtoken");

router.post("/login", (req, res) => {
    const { code } = req.body;

    if (!code) {
        return res.status(400).json({error: "Type the secret code"})
    }
     console.log("الكود اللي المستخدم كتبه:", code);
     console.log("الكود الموجود في ENV:", process.env.ADMIN_CODE);

    if (code !== process.env.ADMIN_CODE) {
        return res.status(401).json({error: "Error Code!"})
    }

    const token = jwt.sign({role: "admin"}, process.env.JWT_SECRET, {
        expiresIn: "30d",
    });

    res.json({token})
});


router.get("/verify", (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({valid: false})
    }

    const token = authHeader.split(" ")[1];


    try {
        
    jwt.verify(token, process.env.JWT_SECRET);
    res.json({valid: true});

    } catch (error) {
        res.status(401).json({valid: false});
    }

});

module.exports = router;