function selectDoctor(name, dept) {
    const data = { doctorName: name, department: dept };
    sessionStorage.setItem('reg_step2', JSON.stringify(data));
    window.location.href = 'patient-register-step3.html';
}
// Render doctors logic matches the inline script from previous step