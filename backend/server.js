const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

// Routes
const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const deptRoutes = require("./routes/departmentRoutes");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/dept", deptRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
