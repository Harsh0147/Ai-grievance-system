const db = require("../config/db");

// Get complaints by department
exports.getComplaintsByDept = (req, res) => {
  const deptName = req.params.deptName;

  const query = "SELECT * FROM complaints WHERE dept = ?";
  db.query(query, [deptName], (err, results) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });
    res.json(results);
  });
};

// Update complaint status
exports.updateComplaintStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const query = "UPDATE complaints SET status = ? WHERE c_id = ?";
  db.query(query, [status, id], (err, result) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });
    res.json({ message: "Status updated" });
  });
};
