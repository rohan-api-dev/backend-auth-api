const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.get("/profile", authMiddleware, (req, res) => {
    res.json({
        message: "Profile data",
        user: req.user
    });
});
router.post("/register", authController.register);
router.post("/login", authController.login);

module.exports = router;