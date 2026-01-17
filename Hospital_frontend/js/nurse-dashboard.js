document.addEventListener("DOMContentLoaded", async () => {
    const nurseName = sessionStorage.getItem('currentNurse') || "Nurse Mary";
    const container = document.getElementById("taskList"); // Matches HTML ID

    try {
        const patients = await getNursePatients(nurseName);

        container.innerHTML = "";

        if (patients.length === 0) {
            container.innerHTML = '<div class="bg-white p-6 rounded shadow text-center">No pending tasks.</div>';
            return;
        }

        patients.forEach(p => {
            const card = document.createElement("div");
            card.className = "bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500 mb-4";
            
            card.innerHTML = `
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="text-xl font-bold">${p.fullname}</h3>
                        <p class="text-sm text-slate-500">ID: ${p.id}</p>
                        <p class="text-sm text-slate-500">From: ${p.doctorName}</p>
                    </div>
                    <span class="bg-orange-100 text-orange-700 px-3 py-1 rounded text-xs font-bold uppercase">Discharge Pending</span>
                </div>
                
                <div class="bg-slate-50 p-4 rounded mb-4">
                    <p class="font-bold text-sm text-slate-700">💊 Prescribed Meds:</p>
                    <p class="text-slate-600 italic">${p.medications || "No medications listed."}</p>
                </div>

                <div class="flex gap-4">
                    <button id="btn-${p.id}" class="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded font-bold flex items-center justify-center gap-2">
                        <span class="material-icons">check_circle</span> Confirm Discharge
                    </button>
                </div>
            `;
            container.appendChild(card);

            // Attach Event Listener
            document.getElementById(`btn-${p.id}`).onclick = () => handleDischarge(p.id);
        });

    } catch (err) {
        console.error(err);
    }

    async function handleDischarge(id) {
        if(confirm("Confirm discharge for this patient?")) {
            const res = await completeDischarge(id);
            if(res.success) {
                alert("Patient Discharged Successfully");
                location.reload();
            }
        }
    }
});