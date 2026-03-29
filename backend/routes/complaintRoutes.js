const express = require("express");
const router = express.Router();
const complaintController = require("../controllers/complaintController");

router.post("/create",complaintController.createComplaint);
router.get("/track/:id",complaintController.trackComplaint);

module.exports = router;
