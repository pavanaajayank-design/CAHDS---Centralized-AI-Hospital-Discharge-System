// patientdashboard.js (registration handler)

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      personalDetails: {
        name: document.getElementById("name").value,
        age: Number(document.getElementById("age").value),
        gender: document.getElementById("gender").value
      },
      contactDetails: {
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value
      },
      department: document.getElementById("department").value,
      doctorAssigned: document.getElementById("doctor").value,
      password: document.getElementById("password").value
    };

    try {
      const res = await fetch("http://localhost:5000/api/patients/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await res.json();

      if (!result.success) {
        alert("Registration failed");
        return;
      }

      document.getElementById("result").innerHTML = `
        <div class="card">
          ✅ Registered Successfully<br>
          <b>Your Patient ID:</b> ${result.patientId}
        </div>
      `;

    } catch (err) {
      console.error(err);
      alert("Registration error");
    }
  });
});