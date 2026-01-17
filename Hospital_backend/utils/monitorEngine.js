module.exports.detectBottleneck = (patient) => {
    if (!patient.nurseTasks) return null;

    const overdue = patient.nurseTasks.filter(
        (t) => t.status === "PENDING" && t.dueAt && new Date(t.dueAt) < new Date()
    );

    if (!overdue.length) return null;

    return {
        department: overdue[0].taskType,
        delayMinutes: Math.floor(
            (Date.now() - new Date(overdue[0].dueAt)) / 60000
        ),
    };
};