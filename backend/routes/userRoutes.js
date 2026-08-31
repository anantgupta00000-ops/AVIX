const express = require("express");
const { register, login, profile } = require("../controllers/userController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.get("/profile", requireAuth, profile);
module.exports = router;
