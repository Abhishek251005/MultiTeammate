const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/register", register);
router.post("/login", login);

router.get("/protected", authMiddleware, (req, res) => {
    res.status(200).json({
        success: true,
        message: "You can access this protected route",
        user: req.user
    });
});

module.exports = router;