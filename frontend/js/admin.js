const BASE_URL = "http://localhost:3000";
const deptSelect = document.getElementById("deptSelect");
const complaintsContainer = document.getElementById("complaintsContainer");

function loadDeptComplaints() {
  const dept = deptSelect.value;
  if(!dept) return alert("Select department");

  fetch(`${BASE_URL}/api/dept/${dept}`)
    .then(res => res.json())
    .then(data => {
      complaintsContainer.innerHTML = "";
      if(data.length===0) complaintsContainer.innerHTML = "<p>No complaints found</p>";

      data.forEach(c=>{
        const card = document.createElement("div");
        card.classList.add("card","mb-2","p-2");
        card.innerHTML = `
          <p><b>ID:</b> ${c.c_id}</p>
          <p><b>Description:</b> ${c.c_desc}</p>
          <p><b>Status:</b> ${c.status}</p>
          <p><b>Priority:</b> ${c.priority}</p>
          <button onclick="updateStatus(${c.c_id}, 'Viewed')">Viewed</button>
          <button onclick="updateStatus(${c.c_id}, 'In Progress')">In Progress</button>
          <button onclick="updateStatus(${c.c_id}, 'Resolved')">Resolved</button>
        `;
        complaintsContainer.appendChild(card);
      });
    });
}

function updateStatus(id,status){
  fetch(`${BASE_URL}/api/dept/update/${id}`,{
    method:"PUT",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({status})
  }).then(()=>loadDeptComplaints());
}
