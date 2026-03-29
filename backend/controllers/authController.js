
const db = require("../config/db");
const bcrypt = require("bcryptjs");

// User / Department / Admin registration
exports.register = (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).send("All fields are required");
  }

  // Hash the password
  const hashedPassword = bcrypt.hashSync(password, 10);

  const query = "INSERT INTO users (username, password, role) VALUES (?, ?, ?)";
  db.query(query, [username, hashedPassword, role], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") return res.status(400).send("Username already exists");
      return res.status(500).send("Database error: " + err.message);
    }
    res.send("Registration successful");
  });
};

// Login
exports.login = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).send("Enter username and password");

  const query = "SELECT * FROM users WHERE username = ?";
  db.query(query, [username], (err, results) => {
    if (err) return res.status(500).send("Database error");
    if (results.length === 0) return res.status(400).send("Invalid username or password");

    const user = results[0];
    const validPassword = bcrypt.compareSync(password, user.password);
    if (!validPassword) return res.status(400).send("Invalid username or password");

    // Return user info including role and dept_name
    res.json({
      username: user.username,
      role: user.role,
      dept_name: user.dept_name || null
    });
  });
};
