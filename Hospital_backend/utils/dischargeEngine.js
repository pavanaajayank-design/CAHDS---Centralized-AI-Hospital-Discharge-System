module.exports.calculateETA = (patient) => {
    let minutes = 0;
    const c = patient.dischargeChecklist;

    if (!c.billingCleared) minutes += 30;
    if (!c.pharmacyCleared) minutes += 20;
    if (!c.nursingCleared) minutes += 15;
    if (!c.recordsCleared) minutes += 10;

    if (patient.riskLevel === "HIGH") minutes += 20;

    return minutes;
};
