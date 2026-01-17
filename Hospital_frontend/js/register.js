let step = 1;

const step1Elements = [
  name,
  age,
  gender,
  email,
  phone,
  address,
  document.querySelector("button[onclick='nextStep(2)']")
];

const step2Elements = [
  document.getElementById("step2"),
  department,
  doctor,
  document.querySelector("button[onclick='nextStep(3)']")
];

const step3Elements = [
  document.getElementById("step3"),
  password,
  document.querySelector("img"),
  document.querySelector("button[onclick='completeRegistration()']")
];

function hideAll() {
  [...step1Elements, ...step2Elements, ...step3Elements].forEach(el => {
    if (el) el.style.display = "none";
  });
}

function nextStep(n) {
  hideAll();
  step = n;

  if (step === 2) {
    step2Elements.forEach(el => el.style.display = "block");
    loadDoctors();
  }

  if (step === 3) {
    step3Elements.forEach(el => el.style.display = "block");
  }
}

function loadDoctors() {
  doctor.innerHTML = "";

  const docs = {
    Cardiology: ["Dr. Sreekand"],
    ENT: ["Dr. Anitha"],
    Dermatology: ["Dr. Raj"],
  };

  docs[department.value].forEach(d => {
    doctor.innerHTML += `<option>${d}</option>`;
  });
}

async function completeRegistration() {
  if (!password.value) {
    alert("Please create a password");
    return;
  }

  const payload = {
    personalDetails: {
      name: name.value,
      age: Number(age.value),
      gender: gender.value,
    },
    contactDetails: {
      email: email.value,
      phone: phone.value,
      address: address.value,
    },
    department: department.value,
    doctorAssigned: doctor.value,
    password: password.value, // ✅ ROOT LEVEL PASSWORD
  };

  const res = await fetch("http://localhost:5000/api/patients/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!data.success) {
    document.getElementById("result").innerHTML =
      "❌ Registration failed. Please try again.";
    return;
  }

  document.getElementById("result").innerHTML = `
    ✅ Registered Successfully<br>
    <b>Your Patient ID:</b> ${data.patientId}<br><br>
    Redirecting to login...
  `;

  setTimeout(() => {
    window.location.href = "index.html";
  }, 2500);
}