document.addEventListener("DOMContentLoaded", loadPatients);

async function loadPatients() {
  const container = document.getElementById("patients");

  try {
    const patients = await getPatients();

    if (!patients || patients.length === 0) {
      container.innerHTML = "<p>No patients found.</p>";
      return;
    }

    container.innerHTML = "";

    patients.forEach(p => {
      const card = document.createElement("div");
      card.className = "patient-card";

      card.innerHTML = `
        <h3>${p.personalDetails.name}</h3>
        <p>Age: ${p.personalDetails.age}</p>
        <p>Gender: ${p.personalDetails.gender}</p>
        <p><strong>Risk:</strong> ${p.riskLevel}</p>

        <button onclick="viewPatient('${p.patientId}')">
          View Details
        </button>
      `;

      container.appendChild(card);
    });

  } catch (err) {
    console.error(err);
    container.innerHTML = "<p>Error loading patients.</p>";
  }
}

function viewPatient(id) {
  window.location.href = `patient.html?id=${id}`;
}
