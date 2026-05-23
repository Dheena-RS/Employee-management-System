const tableBody = document.getElementById("tableBody");
const employees = JSON.parse(localStorage.getItem("employees")) || [];
employees.forEach((emp,index) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${emp.name}</td>
    <td>${emp.email}</td>
    <td>${emp.doj}</td>
    <td>${emp.department}</td>
    <td>${emp.role}</td>
    <td>${emp.gender}</td>
    <td>${emp.salary}</td>
    <td><button onclick="deleteEmployee(${index})">Delete</button></td>
    `;
    tableBody.appendChild(row);
});
function deleteEmployee(index){
    employees.splice(index,1)
    localStorage.setItem("employees",JSON.stringify(employees))
    window.location.reload()
}

const addEmployeeBtn=document.getElementById("addemployeesbtn")
addEmployeeBtn.addEventListener("click",()=>{
    window.location.href="index.html"
})
