const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Ensure the file path matches strictly
const patientRoutes = require("./routes/patientRoutes");
app.use("/api/patients", patientRoutes);

mongoose
    .connect("mongodb://127.0.0.1:27017/ai_hospital")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.error(err));

app.get("/", (req, res) => {
    res.send("AI Hospital Backend Running");
});

app.listen(5000, () =>
    console.log("Server running on port 5000")
);