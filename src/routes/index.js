const express = require("express");
const router = express.Router();
const homeController = require("../controllers/homeController");

router.get("/", homeController.homePage);
router.get("/api/message", homeController.apiMessage);

module.exports = router;
