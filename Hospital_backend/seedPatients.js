const mongoose = require("mongoose");
const Patient = require("./models/Patient");
const { generatePatientId } = require("./utils/patientIdGenerator");

mongoose.connect("mongodb://127.0.0.1:27017/ai_hospital");

const patients = [
  { name: "Ravi Kumar", age: 45, gender: "Male" },
  { name: "Ananya Sharma", age: 32, gender: "Female" },
  { name: "Mohit Verma", age: 60, gender: "Male" },
  { name: "Sneha Iyer", age: 27, gender: "Female" },
  { name: "Rahul Das", age: 55, gender: "Male" },
  { name: "Pooja Nair", age: 40, gender: "Female" },
  { name: "Arjun Mehta", age: 36, gender: "Male" },
  { name: "Neha Singh", age: 29, gender: "Female" },
  { name: "Vikram Rao", age: 68, gender: "Male" },
  { name: "Kavya Patel", age: 22, gender: "Female" },
];

async function seed() {
  await Patient.deleteMany();

  for (let p of patients) {
    await Patient.create({
      patientId: generatePatientId(),
      loginCredentials: { password: "patient" },
      personalDetails: p,
      contactDetails: {
        email: `${p.name.split(" ")[0].toLowerCase()}@mail.com`,
        phone: "9999999999",
        address: "Bangalore",
      },
      department: "Cardiology",
      doctorAssigned: "Dr. Sreekand",
      headNurseAssigned: "Nurse Mary",
      riskLevel: p.age > 60 ? "HIGH" : "LOW",
    });
  }

  console.log("✅ Seed complete");
  process.exit();
}

seed();