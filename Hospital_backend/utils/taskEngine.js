module.exports.generateHighRiskTasks = () => [
    {
        taskType: "HIGH_RISK_MONITORING",
        priority: "HIGH",
        status: "PENDING",
        dueAt: new Date(Date.now() + 30 * 60000), // Due in 30 mins
    },
];
