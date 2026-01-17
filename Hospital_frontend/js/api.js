// THIS URL MUST MATCH YOUR BACKEND SERVER PORT
const BASE_URL = "http://localhost:5000/api/patients";

/* =========================================
   BRIDGE TO BACKEND (Hospital_backend)
========================================= */

// 1. GET ALL PATIENTS (For Admin Dashboard)
async function getPatients() {
  try {
    const res = await fetch(BASE_URL);
    return await res.json();
  } catch (err) {
    console.error("Connection Error:", err);
    return [];
  }
}

// 2. GET SINGLE PATIENT (For Patient Dashboard)
async function getPatientById(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`);
    return await res.json();
  } catch (err) {
    console.error("Error fetching patient:", err);
    return null;
  }
}

// 3. GET PATIENTS FOR DOCTOR (For Doctor Dashboard)
async function getDoctorPatients(doctorName) {
  try {
    const res = await fetch(`${BASE_URL}/doctor/${encodeURIComponent(doctorName)}`);
    return await res.json();
  } catch (err) {
    console.error("Error fetching doctor patients:", err);
    return [];
  }
}

// 4. GET PATIENTS FOR NURSE (For Nurse Dashboard)
async function getNursePatients(nurseName) {
  try {
    const res = await fetch(`${BASE_URL}/nurse/${encodeURIComponent(nurseName)}`);
    return await res.json();
  } catch (err) {
    console.error("Error fetching nurse tasks:", err);
    return [];
  }
}

// 5. LOGIN
async function loginUser(credentials) {
  try {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    return await res.json();
  } catch (err) {
    console.error("Login Error:", err);
    return { success: false };
  }
}

// 6. ACTIONS (Doctor requests discharge)
async function dischargePatient(patientId, nurseName, medications) {
  try {
    const res = await fetch(`${BASE_URL}/discharge/request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientId, nurse: nurseName }),
    });
    return await res.json();
  } catch (err) {
    return { success: false };
  }
}

// 7. ACTIONS (Nurse confirms discharge)
async function completeDischarge(patientId) {
  try {
    const res = await fetch(`${BASE_URL}/discharge/complete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientId }),
    });
    return await res.json();
  } catch (err) {
    return { success: false };
  }
}