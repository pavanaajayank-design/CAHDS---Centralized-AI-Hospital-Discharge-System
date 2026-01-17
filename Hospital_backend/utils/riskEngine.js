module.exports.calculateRisk = (patient) => {
    const age = patient.personalDetails?.age || 0;

    // 1. AGE RULES (Critical)
    if (age >= 70) return "HIGH";
    if (age >= 60) return "MEDIUM";

    let score = 0;

    // 2. PRESCRIPTION COUNT
    if (patient.prescriptions && patient.prescriptions.length >= 3) score += 2;

    // 3. PENDING TASKS
    const pendingTasks = patient.nurseTasks ? patient.nurseTasks.filter(
        t => t.status === "PENDING"
    ).length : 0;

    if (pendingTasks >= 2) score += 2;

    // 4. BILLING THRESHOLD
    if (patient.billingSummary && patient.billingSummary.roomCharges >= 8000) score += 1;

    // 5. CALCULATE FINAL SCORE
    if (score >= 4) return "HIGH";
    if (score >= 2) return "MEDIUM";
    return "LOW";
};