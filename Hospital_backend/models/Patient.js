const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema(
  {
    patientId: { type: String, unique: true, required: true },

    loginCredentials: {
      password: { type: String, required: true },
    },

    personalDetails: {
      name: String,
      age: Number,
      gender: String,
    },

    contactDetails: {
      email: String,
      phone: String,
      address: String,
    },

    department: String,
    doctorAssigned: String,
    headNurseAssigned: String,

    dischargeRequested: { type: Boolean, default: false },
    dischargeStatus: { type: String, default: "ADMITTED" },

    riskLevel: { type: String, default: "LOW" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", PatientSchema);