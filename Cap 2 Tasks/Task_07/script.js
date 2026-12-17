
let students = [
    {id: 1, name: "Aman", marks: 75, attendance: 85},
    {id: 2, name: "Rahul", marks: 55, attendance: 70},
    {id: 3, name: "Harshit", marks: 90, attendance: 95},
    {id: 4, name: "Karan", marks: 65, attendance: 80},
    {id: 5, name: "Rohan", marks: 45, attendance: 60}
];

let student = students.find(s => s.id === 3);
console.log("Student with ID 3:", student);

let names = students.map(s => s.name);
console.log("Student Names:", names);

let passedStudents = students.filter(s => s.marks >= 60);
console.log("Students with 60 or more marks:", passedStudents);

students.forEach(s => {
    console.log("Name:", s.name, "Marks:", s.marks);
});

let totalMarks = students.reduce((total, s) => total + s.marks, 0);
console.log("Total Marks:", totalMarks);

let averageMarks = totalMarks / students.length;
console.log("Average Marks:", averageMarks);
