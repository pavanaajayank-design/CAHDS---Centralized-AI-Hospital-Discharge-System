const express = require("express");
const router = express.Router();

const {
  registerPatient,
  patientLogin,
  getPatients,
  getPatientById,
  getDoctorPatients,
  requestDischarge,
  getNursePatients,
  completeDischarge,
  getDischargeETA,
  getBottleneck,
} = require("../controllers/patientController");

// Registration & Login
router.post("/register", registerPatient);
router.post("/login", patientLogin);

// Admin
router.get("/", getPatients);

// Doctor (MUST COME BEFORE /:id)
router.get("/doctor/:doctor", getDoctorPatients);
router.post("/discharge/request", requestDischarge);

// Nurse
router.get("/nurse/:nurse", getNursePatients);
router.post("/discharge/complete", completeDischarge);

// AI
router.get("/discharge/eta/:patientId", getDischargeETA);
router.get("/bottleneck/:patientId", getBottleneck);

// Patient (LAST)
router.get("/:id", getPatientById);

module.exports = router;