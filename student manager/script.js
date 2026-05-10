// Array of student objects
let students = [
    {
        name: "Rahul",
        marks: [80, 75, 90]
    },
    {
        name: "Aisha",
        marks: [85, 70, 88]
    },
    {
        name: "Kiran",
        marks: [60, 65, 70]
    }
];

// Function to calculate average
function calculateAverage(marks) {
    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    return total / marks.length;
}

// Display results
students.forEach(function(student) {
    let avg = calculateAverage(student.marks);
    console.log("Name:", student.name);
    console.log("Average Marks:", avg);
    console.log("--------------------");
});