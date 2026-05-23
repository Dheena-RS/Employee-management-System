const form = document.getElementById("empform");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const doj = document.getElementById("doj").value;
    const department = document.getElementById("department").value;
    const role = document.getElementById("role").value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value || "";
    const salary = document.getElementById("salary").value;
    
    const employee = {
        name,
        email,
        doj,
        department,
        role,
        gender,
        salary
    };
    
    const existingData = JSON.parse(localStorage.getItem("employees")) || [];
    existingData.push(employee);
    localStorage.setItem("employees", JSON.stringify(existingData));
    window.location.href = "dashboard.html";
});