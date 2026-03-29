const express = require("express");
const router = express.Router();
const departmentController = require("../controllers/departmentController");

// Get complaints for a department (used by department and admin)
router.get("/:deptName", departmentController.getComplaintsByDept);

// Update complaint status (used by department dashboard)
router.put("/update/:id", departmentController.updateComplaintStatus);

module.exports = router;
