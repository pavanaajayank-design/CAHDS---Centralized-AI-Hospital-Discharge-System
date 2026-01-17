// login.js

function updateLoginForm() {
  const role = document.getElementById("role").value;

  const username = document.getElementById("username");
  const patientId = document.getElementById("patientId");
  const password = document.getElementById("password");

  // Reset display
  username.style.display = "none";
  patientId.style.display = "none";
  password.style.display = "none";

  if (role === "patient") {
    patientId.style.display = "block";
    password.style.display = "block";
  } else if (role) {
    username.style.display = "block";
    password.style.display = "block";
  }
}

async function login() {
  const role = document.getElementById("role").value;
  const username = document.getElementById("username").value;
  const patientIdVal = document.getElementById("patientId").value;
  const passwordVal = document.getElementById("password").value;

  if (!role) {
    alert("Please select a role");
    return;
  }

  // --- PATIENT LOGIN ---
  if (role === "patient") {
    if(!patientIdVal) { alert("Enter Patient ID"); return; }
    
    // Use the API function we created
    const result = await loginUser({ patientId: patientIdVal, password: passwordVal });
    
    if (result.success) {
      // Save session
      sessionStorage.setItem('currentUser', JSON.stringify(result.user));
      window.location.href = "patient.html";
    } else {
      alert("Login Failed: ID not found.");
    }
    return;
  }

  // --- STAFF LOGIN (Hardcoded for Demo) ---
  if (role === "doctor") {
    // Save doctor name to session to use in dashboard
    sessionStorage.setItem('currentDoctor', username || "Dr. Sreekand");
    window.location.href = "doctor-dashboard.html";
    return;
  }

  if (role === "nurse") {
    sessionStorage.setItem('currentNurse', username || "Nurse Mary");
    window.location.href = "nurse-dashboard.html";
    return;
  }

  if (role === "admin") {
    if(passwordVal === "admin") {
        window.location.href = "admin-dashboard.html";
    } else {
        alert("Admin password is 'admin'");
    }
    return;
  }
}