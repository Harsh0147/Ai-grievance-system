const db = require("../config/db");

// 🔹 Priority decision logic
function getPriority(description) {
  const text = description.toLowerCase();

  if (
    text.includes("accident") ||
    text.includes("theft") ||
    text.includes("violence") ||
    text.includes("emergency") ||
    text.includes("murder")
  ) {
    return "High";
  } 
  else if (
    text.includes("delay") ||
    text.includes("not working") ||
    text.includes("problem") ||
    text.includes("issue")
  ) {
    return "Medium";
  } 
  else {
    return "Low";
  }
}

// 🔹 Create Complaint
exports.createComplaint = (req, res) => {
  const { c_desc, dept } = req.body;
  if (!c_desc || !dept) {
    return res.status(400).send("Fill all fields");
  }

  const priority = getPriority(c_desc); // ✅ AUTO ASSIGNED
  const status = "Submitted";

  const sql = `
    INSERT INTO complaints (c_desc, dept, priority, status)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [c_desc, dept, priority, status], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error submitting complaint");
    }
    res.json({ complaintId: result.insertId });
  });
};

// 🔹 Track Complaint
exports.trackComplaint = (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM complaints WHERE c_id=?";

  db.query(sql, [id], (err, result) => {
    if (err || result.length === 0) {
      return res.status(404).send("Complaint not found");
    }
    res.json(result[0]);
  });
};
