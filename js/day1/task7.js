let employeeName = "Ayyappa";
let employeeId = 101;
let department = "Development";
let basicSalary = 40000;
let hra = 10000;
let bonus = 5000;
let deduction = 2000;
let isPermanent = true;

let employeeDetails = {
    company : "Technova Solutions",
    designation : "Business Analyst",
    experience : 5
}; 

let total = (basicSalary + hra + bonus);
let netSalary = (total - deduction);
let annualSalary = (netSalary * 12);

department = "Development & Testing";
bonus = 7000;
total = (basicSalary + hra + bonus);
netSalary = (total - deduction);

let skills = ["HTML", "CSS", "JavaScript"];

console.log(`The employee ${employeeName} employee Id ${employeeId}, department ${department} with basic salary of 
    ${basicSalary}, allowances ${hra} and bouns ${bonus} with deduction ${deduction} and total net salary ${netSalary}, annual salary of ${annualSalary}`)

    console.log(`Company: ${employeeDetails.company}`);
console.log(`Designation: ${employeeDetails.designation}`);
console.log(`Experience: ${employeeDetails.experience} years`);