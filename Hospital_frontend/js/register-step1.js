document.getElementById("step1Form").addEventListener("submit", function (e) {
    e.preventDefault();
    const data = {
        fullname: document.getElementById("fullname").value,
        dob: document.getElementById("dob").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value
    };
    sessionStorage.setItem("reg_step1", JSON.stringify(data));
    window.location.href = "patient-register-step2.html";
});