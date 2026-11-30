const students = [
    { id: 101, name: "Aman", marks: 82, course: "Java" },
    { id: 102, name: "Priya", marks: 95, course: "Python" },
    { id: 103, name: "Rahul", marks: 67, course: "Java" },
    { id: 104, name: "Neha", marks: 76, course: "Web" },
    { id: 105, name: "Rohan", marks: 88, course: "Python" }
];

// Push
console.log("Push");
students.push({
    id: 106,
    name: "Simran",
    marks: 91,
    course: "Java"
});
console.log(students);

// Pop
console.log("Pop");
let lastStudent = students.pop();
console.log(lastStudent);

// Unshift
console.log("Unshift");
students.unshift({
    id: 100,
    name: "Ankit",
    marks: 80,
    course: "Web"
});
console.log(students);

// Shift
console.log("Shift");
let firstStudent = students.shift();
console.log(firstStudent);

// Splice
console.log("Splice");
let pos = students.findIndex(function(student) {
    return student.id === 103;
});

students.splice(pos, 1, {
    id: 107,
    name: "Karan",
    marks: 78,
    course: "Java"
});

console.log(students);

// Slice
console.log("Slice");
let firstThree = students.slice(0, 3);
console.log(firstThree);

// for...of
console.log("for...of");

for (let student of students) {
    console.log(student.name, student.course, student.marks);
}

// forEach
console.log("forEach");

students.forEach(function(student) {
    console.log(student.name);
});

// map
console.log("Map");

let names = students.map(function(student) {
    return student.name;
});

console.log(names);

// filter
console.log("Filter");

let goodStudents = students.filter(function(student) {
    return student.marks >= 80;
});

console.log(goodStudents);

// reduce
console.log("Reduce");

let total = students.reduce(function(sum, student) {
    return sum + student.marks;
}, 0);

let average = total / students.length;

console.log("Total Marks:", total);
console.log("Average Marks:", average);

// sort
console.log("Sort");

let asc = [...students];
asc.sort(function(a, b) {
    return a.marks - b.marks;
});

console.log("Ascending Order");
asc.forEach(function(student) {
    console.log(student.marks);
});

let desc = [...students];
desc.sort(function(a, b) {
    return b.marks - a.marks;
});

console.log("Descending Order");
desc.forEach(function(student) {
    console.log(student.marks);
});