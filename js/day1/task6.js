let studentName = "Ayyappa";
let rollNumber = 101;
let subjects = ["HTML", "CSS", "JavaScript"];
let htmlMarks = 85;
let cssMarks = 90;
let jsMarks = 95;
let isPassed = true; 

let studentDetails = {
    college : "Parul University",
    course : "B.tech",
    year : 2026
}

console.log(`Student Name : ${studentName}`);
console.log(`Student Roll.no : ${rollNumber}`);
console.log(`Subjects : ${subjects}`);
console.log(`Html Marks : ${htmlMarks}`);
console.log(`CSS Marks : ${cssMarks}`);
console.log(`JS Marks : ${jsMarks}`);
console.log(`Student got passed : ${isPassed}`);
console.log(`Student Details : College - ${studentDetails.college}, Course - ${studentDetails.course}, Year - ${studentDetails.year}`);

const total =  (htmlMarks + cssMarks + jsMarks);
console.log(`Total of student : ${total}`);

const averageMarks = (total/3);
console.log(`Average Marks : ${averageMarks}`);

jsMarks = 98;
isPassed = true;

console.log(`Updated JS Marks : ${jsMarks}`);
console.log(`Updated Student got passed : ${isPassed}`);

console.log(typeof studentName);
console.log(typeof rollNumber);
console.log(typeof subjects);
console.log(typeof studentDetails);
console.log(typeof isPassed);

