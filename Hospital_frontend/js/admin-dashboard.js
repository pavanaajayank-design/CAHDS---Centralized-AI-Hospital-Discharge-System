document.addEventListener("DOMContentLoaded", async () => {
    const patients = await getPatients();
    
    // Calculate Stats
    const total = patients.length;
    const discharged = patients.filter(p => p.status === "Discharged").length;
    const admitted = total - discharged;
    const highRisk = Math.floor(total * 0.1); // Mock 10% risk

    // Update UI
    document.getElementById("count-total").innerText = total;
    document.getElementById("count-admitted").innerText = admitted;
    document.getElementById("count-discharged").innerText = discharged;
    document.getElementById("count-high-risk").innerText = highRisk;

    // Render Table
    const tbody = document.getElementById("table-body");
    tbody.innerHTML = "";

    patients.forEach(p => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${p.id}</td>
            <td>${p.fullname}</td>
            <td>${p.department}</td>
            <td>${p.doctorName}</td>
            <td>${p.nurseName || "-"}</td>
            <td>${p.status}</td>
            <td>Low</td>
        `;
        tbody.appendChild(row);
    });
});