const controller = require('./controllers/patientController');
console.log("Exports found:", Object.keys(controller));

const required = [
  "registerPatient", "patientLogin", "getPatients", "getPatientById",
  "getDoctorPatients", "requestDischarge", "getNursePatients",
  "completeDischarge", "getDischargeETA", "getBottleneck"
];

const missing = required.filter(k => typeof controller[k] !== 'function');

if (missing.length > 0) {
    console.error("❌ MISSING or NOT A FUNCTION:", missing);
    process.exit(1);
} else {
    console.log("✅ All exports present and are functions.");
}
