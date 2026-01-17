const Patient = require("../models/Patient");
const { generatePatientId } = require("../utils/patientIdGenerator");

/* ================= REGISTER ================= */
exports.registerPatient = async (req, res) => {
  try {
    const patientId = generatePatientId();

    const nurse =
      req.body.department === "Cardiology"
        ? "Nurse Mary"
        : "Nurse John";

    // ✅ HARD VALIDATION
    if (!req.body.password) {
      return res.status(400).json({
        success: false,
        message: "Password is required",
      });
    }

    if (!req.body.personalDetails?.name) {
      return res.status(400).json({
        success: false,
        message: "Personal details missing",
      });
    }

    const patient = await Patient.create({
      patientId,
      loginCredentials: {
        password: req.body.password, // ✅ ALWAYS STORED
      },
      personalDetails: req.body.personalDetails,
      contactDetails: req.body.contactDetails,
      department: req.body.department,
      doctorAssigned: req.body.doctorAssigned,
      headNurseAssigned: nurse,
      dischargeRequested: false,
      dischargeStatus: "ADMITTED",
      riskLevel: "LOW",
    });

    res.status(201).json({
      success: true,
      patientId,
    });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
};

/* ================= LOGIN ================= */
exports.patientLogin = async (req, res) => {
  const { patientId, password } = req.body;

  if (!patientId || !password) {
    return res.json({ success: false });
  }

  const patient = await Patient.findOne({
    patientId,
    "loginCredentials.password": password,
  });

  if (!patient) {
    return res.json({ success: false });
  }

  res.json({
    success: true,
    patientId,
  });
};

/* ================= ADMIN ================= */
exports.getPatients = async (req, res) => {
  const patients = await Patient.find().sort({ createdAt: -1 });
  res.json(patients);
};

/* ================= PATIENT ================= */
exports.getPatientById = async (req, res) => {
  const patient = await Patient.findOne({ patientId: req.params.id });
  if (!patient) {
    return res.status(404).json({ message: "Patient not found" });
  }
  res.json(patient);
};

/* ================= DOCTOR ================= */
exports.getDoctorPatients = async (req, res) => {
  const patients = await Patient.find({
    doctorAssigned: req.params.doctor,
  });
  res.json(patients);
};

/* ================= REQUEST DISCHARGE ================= */
exports.requestDischarge = async (req, res) => {
  const { patientId, nurse } = req.body;

  await Patient.findOneAndUpdate(
    { patientId },
    {
      dischargeRequested: true,
      headNurseAssigned: nurse,
    }
  );

  res.json({ success: true });
};

/* ================= NURSE ================= */
exports.getNursePatients = async (req, res) => {
  const patients = await Patient.find({
    headNurseAssigned: req.params.nurse,
    dischargeRequested: true,
    dischargeStatus: "ADMITTED",
  });
  res.json(patients);
};

/* ================= COMPLETE DISCHARGE ================= */
exports.completeDischarge = async (req, res) => {
  const { patientId } = req.body;

  await Patient.findOneAndUpdate(
    { patientId },
    {
      dischargeStatus: "DISCHARGED",
      dischargeRequested: false,
      riskLevel: "LOW",
    }
  );

  res.json({ success: true });
};

/* ================= AI MOCK ================= */
exports.getDischargeETA = async (req, res) => {
  res.json({ eta: "2 Days", confidence: "High" });
};

exports.getBottleneck = async (req, res) => {
  res.json({ bottleneck: "Lab Results Pending", severity: "Medium" });
};