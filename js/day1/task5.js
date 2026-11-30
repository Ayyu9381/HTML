let developerName = "Ayyappa";
let age = 25;
let city = "Hyderabad";
let isDeveloper = true;
let skills = ["HTML", "CSS", "JavaScript"];
let developer = {
    role: "Full Stack Developer",
    experience: 5
}; 
let previousCompany = null;
let futureGoal; 

console.log(`Developer Name: ${developerName}`);
console.log(`Age: ${age}`);
console.log(`City: ${city}`);
console.log(`Is Developer: ${isDeveloper}`);
console.log(`Skills: ${skills.join(", ")}`);
console.log(`Role: ${developer.role}`);
console.log(`Role: ${developer.experience}`);
console.log(`Previous Company: ${previousCompany}`);
console.log(`Future Goal: ${futureGoal}`);

age = 26;
city = "Ahmedabad";

console.log(`Updated Age: ${age}`);
console.log(`Updated City: ${city}`);

console.log(typeof(developerName));
console.log(typeof(age));
console.log(typeof(city));
console.log(typeof(isDeveloper));
console.log(typeof(skills));
console.log(typeof(developer));
console.log(typeof(previousCompany));
console.log(typeof(futureGoal));

