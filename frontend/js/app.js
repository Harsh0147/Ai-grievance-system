const BASE_URL = "http://localhost:3000";

/* ---------------- ROLE SELECTION ---------------- */
let selectedRole = ""; // user | admin | dept

function setRole(role) {
  selectedRole = role;

  // Remove active class from all role cards
  document.querySelectorAll(".role-card").forEach(card => {
    card.classList.remove("active-role");
  });

  // Add active class to selected role
  document.getElementById(`role-${role}`).classList.add("active-role");
}


/* ---------------- REGISTER ---------------- */
function register() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Fill all fields");
    return;
  }

  fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username,
      password,
      role: "USER"
    })
  })
    .then(res => res.text())
    .then(msg => {
      alert(msg);
      if (msg === "Registration successful") {
        window.location.href = "index.html";
      }
    })
    .catch(err => alert("Error: " + err));
}

/* ---------------- LOGIN ---------------- */
function login() {
  
  const username = document.getElementById("user").value;
  const password = document.getElementById("pass").value;

  if (!selectedRole) {
  document.querySelectorAll(".role-card").forEach(card => {
    card.classList.add("shake");
    setTimeout(() => card.classList.remove("shake"), 400);
  });
  alert("Please select a role");
  return;
}


  if (!username || !password) {
    alert("Enter username and password");
    return;
  }

  fetch(`${BASE_URL}/api/auth/login`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username, password })
})
.then(async res => {
  const text = await res.text();

  if (!res.ok) {
    alert(text);   // shows backend error clearly
    return;
  }

  const data = JSON.parse(text);

  /* ---------- ROLE VALIDATION ---------- */
  if (
    (selectedRole === "user" && data.role !== "USER") ||
    (selectedRole === "admin" && data.role !== "ADMIN") ||
    (selectedRole === "dept" && data.role !== "DEPARTMENT")
  ) {
    alert("Role mismatch! Invalid credentials for selected role.");
    return;
  }

  /* ---------- REDIRECTION ---------- */
  if (data.role === "USER") {
    window.location.href = "user-dashboard.html";
  } 
  else if (data.role === "DEPARTMENT") {
    localStorage.setItem("loggedDept", data.username);
    window.location.href = "dept-dashboard.html";
  } 
  else if (data.role === "ADMIN") {
    localStorage.setItem("loggedAdmin", "true");
    window.location.href = "admin-dashboard.html";
  }
})
.catch(() => alert("Server error"));

}

/* ---------------- USER DASHBOARD ---------------- */
function submitComplaint() {
  const desc = document.getElementById("desc").value;
  const dept = document.getElementById("dept").value;

  if (!desc || !dept) {
    alert("Fill all fields");
    return;
  }

  fetch(`${BASE_URL}/api/complaints/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ c_desc: desc, dept })
  })
    .then(res => res.json())
    .then(data => {
      alert("Complaint submitted. ID: " + data.complaintId);
      document.getElementById("desc").value = "";
      document.getElementById("dept").value = "";
    })
    .catch(() => alert("Error submitting complaint"));
}

function track() {
  const cid = document.getElementById("cid").value;
  if (!cid) {
    alert("Enter Complaint ID");
    return;
  }

  fetch(`${BASE_URL}/api/complaints/track/${cid}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("result").innerHTML = `
        <p><b>Status:</b> ${data.status}</p>
        <p><b>Priority:</b> ${data.priority}</p>
        <p><b>Department:</b> ${data.dept}</p>
      `;
    })
    .catch(() => alert("Complaint not found"));
}

/* ---------------- DEPARTMENT DASHBOARD ---------------- */
function loadDeptComplaints() {
  const deptUser = localStorage.getItem("loggedDept");
  if (!deptUser) {
    alert("Not logged in as department");
    return;
  }

  let deptName = "";
  if (deptUser === "transport_dept") deptName = "Transport";
  else if (deptUser === "health_dept") deptName = "Health";
  else if (deptUser === "education_dept") deptName = "Education";
  else if (deptUser === "police_dept") deptName = "Police";

  const complaints = document.getElementById("complaints");

  fetch(`${BASE_URL}/api/dept/${deptName}`)
    .then(res => res.json())
    .then(data => {
      complaints.innerHTML = "";

      if (data.length === 0) {
        complaints.innerHTML = "<p>No complaints submitted</p>";
        return;
      }

      data.forEach(c => {
        const card = document.createElement("div");
        card.className = "card mb-2 p-2";
        card.innerHTML = `
          <p><b>ID:</b> ${c.c_id}</p>
          <p><b>Description:</b> ${c.c_desc}</p>
          <p><b>Status:</b> ${c.status}</p>
          <p><b>Priority:</b> ${c.priority}</p>
          <button onclick="updateStatus(${c.c_id}, 'Viewed')">Viewed</button>
          <button onclick="updateStatus(${c.c_id}, 'In Progress')">In Progress</button>
          <button onclick="updateStatus(${c.c_id}, 'Resolved')">Resolved</button>
        `;
        complaints.appendChild(card);
      });
    })
    .catch(() => complaints.innerHTML = "<p>Error loading complaints</p>");
}

function updateStatus(id, status) {
  fetch(`${BASE_URL}/api/dept/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  })
    .then(() => loadDeptComplaints())
    .catch(() => alert("Error updating status"));
}

/* ---------------- ADMIN DASHBOARD ---------------- */
function loadAdminComplaints() {
  const deptName = document.getElementById("adminDeptSelect").value;
  if (!deptName) {
    alert("Select a department");
    return;
  }

  const container = document.getElementById("adminComplaints");

  fetch(`${BASE_URL}/api/dept/${deptName}`)
    .then(res => res.json())
    .then(data => {
      container.innerHTML = "";

      if (data.length === 0) {
        container.innerHTML = "<p>No complaints for this department</p>";
        return;
      }

      data.forEach(c => {
        const card = document.createElement("div");
        card.className = "card mb-2 p-2";
        card.innerHTML = `
          <p><b>ID:</b> ${c.c_id}</p>
          <p><b>Description:</b> ${c.c_desc}</p>
          <p><b>Status:</b> ${c.status}</p>
          <p><b>Priority:</b> ${c.priority}</p>
        `;
        container.appendChild(card);
      });
    })
    .catch(() => container.innerHTML = "<p>Error loading complaints</p>");
}

/* ---------------- DARK MODE ---------------- */
function toggleDark() {
  document.body.classList.toggle("dark-mode");
}
