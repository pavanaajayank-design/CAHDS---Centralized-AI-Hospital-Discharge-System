document.addEventListener("DOMContentLoaded", async () => {
    // Get User from Login Session
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

    if (!currentUser) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    // Refresh data from "Database" (LocalStorage) to get latest status
    const patientData = await getPatientById(currentUser.id);

    // Update HTML Elements
    document.getElementById("p-name").innerText = patientData.fullname;
    document.getElementById("p-id").innerText = `ID: ${patientData.id}`;
    document.getElementById("p-age").innerText = getAge(patientData.dob);
    document.getElementById("p-phone").innerText = patientData.phone;
    document.getElementById("p-dept").innerText = patientData.department;
    document.getElementById("p-doc").innerText = patientData.doctorName;

    // Status Badge Logic
    const statusBadge = document.getElementById("p-status-badge");
    statusBadge.innerText = patientData.status;

    if(patientData.status === "Discharged") {
        statusBadge.style.background = "#d1fae5"; // Green
        statusBadge.style.color = "#065f46";
        document.getElementById("discharge-msg").innerText = "You have been discharged.";
    } else if(patientData.status.includes("Pending")) {
        statusBadge.style.background = "#ffedd5"; // Orange
        statusBadge.style.color = "#9a3412";
        document.getElementById("discharge-msg").innerText = "Doctor has requested discharge. Nurse reviewing.";
    }

    // Fill AI Insights (Mock Data)
    document.getElementById("ai-eta").innerText = "Today, 4:00 PM";
    document.getElementById("ai-bottleneck").innerText = "Pharmacy Clearance";
    document.getElementById("ai-confidence").innerText = "High (92%)";
});

function getAge(dob) {
    if(!dob) return "-";
    const birthDate = new Date(dob);
    const ageDifMs = Date.now() - birthDate.getTime();
    const ageDate = new Date(ageDifMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
}