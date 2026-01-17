const http = require('http');

function postRequest(path, data) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(JSON.stringify(data))
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve(JSON.parse(body)));
        });

        req.on('error', (e) => reject(e));
        req.write(JSON.stringify(data));
        req.end();
    });
}

async function testFlow() {
    console.log("Starting Test Flow...");
    try {
        // 1. Register
        const regData = {
            personalDetails: { name: "Test User", age: 30 },
            department: "Cardiology",
            doctorAssigned: "Dr. Who",
            loginCredentials: { password: "password123" }
        };
        console.log("Registering...", regData);
        const regRes = await postRequest('/api/patients/register', regData);
        console.log("Register Response:", regRes);

        if (!regRes.success) throw new Error("Registration Failed");

        // 2. Login
        const loginData = {
            patientId: regRes.patientId,
            password: "password123"
        };
        console.log("Logging in...", loginData);
        const loginRes = await postRequest('/api/patients/login', loginData);
        console.log("Login Response:", loginRes);

        if (loginRes.success) {
            console.log("✅ TEST PASSED: Login Successful");
        } else {
            console.log("❌ TEST FAILED: Login Failed");
        }

    } catch (err) {
        console.error("❌ TEST FAILED:", err.message);
    }
}

testFlow();
