document.addEventListener("DOMContentLoaded", async () => {
    // Get logged in doctor or default
    const doctorName = sessionStorage.getItem('currentDoctor') || "Dr. Sreekand";
    
    // Update Header
    const welcome = document.querySelector("p.text-white.text-sm");
    if(welcome) welcome.innerText = doctorName;

    const listContainer = document.getElementById("patientList"); // Matches HTML from previous step
    const detailPanel = document.getElementById("detail-panel");
    const emptyState = document.getElementById("empty-state");

    try {
        listContainer.innerHTML = '<p class="text-center text-gray-500 mt-4">Loading patients...</p>';
        
        // Fetch from api.js
        const patients = await getDoctorPatients(doctorName);
        
        listContainer.innerHTML = ""; // Clear loading

        if (patients.length === 0) {
            listContainer.innerHTML = '<p class="text-center text-gray-500 mt-4">No patients assigned.</p>';
            return;
        }

        patients.forEach(p => {
            const btn = document.createElement("button");
            btn.className = "w-full text-left bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:ring-2 hover:ring-blue-500 transition mb-3";
            btn.onclick = () => loadPatientDetails(p); // Click handler

            btn.innerHTML = `
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <p class="font-bold text-slate-800">${p.fullname}</p>
                        <p class="text-xs text-slate-500 uppercase">ID: ${p.id}</p>
                    </div>
                    <span class="bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase">${p.status}</span>
                </div>
            `;
            listContainer.appendChild(btn);
        });

    } catch (err) {
        console.error(err);
        listContainer.innerHTML = "<p class='text-red-500 text-center'>Error loading data.</p>";
    }

    // Function to show details on the right side
    window.loadPatientDetails = function(patient) {
        emptyState.classList.add("hidden");
        detailPanel.classList.remove("hidden");

        // Fill Data
        document.getElementById("selected-patient-name").innerText = patient.fullname;
        document.getElementById("selected-patient-initial").innerText = patient.fullname.charAt(0);
        
        // Setup Discharge Button
        const dischargeBtn = document.querySelector("button[onclick='return false;']"); // The button in the form
        if(dischargeBtn) {
            // Remove old listeners and add new one
            const newBtn = dischargeBtn.cloneNode(true);
            dischargeBtn.parentNode.replaceChild(newBtn, dischargeBtn);
            
            newBtn.onclick = async () => {
                const meds = document.querySelector("textarea").value;
                const nurse = document.querySelector("select").value;
                
                if(nurse === "Select Nurse...") { alert("Please select a nurse"); return; }

                const res = await dischargePatient(patient.id, nurse, meds);
                if(res.success) {
                    alert("Discharge Request Sent!");
                    location.reload();
                }
            };
        }
    };
});