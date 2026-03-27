
let students = [
    {
        name: "Ranjita",
        marks: [80, 85, 90]
    },
    {
        name: "Anita",
        marks: [70, 75, 80]
    },
    {
        name: "Rahul",
        marks: [60, 65, 70]
    }
];


function calculateAverage(marks){
    let sum = 0;

    for(let i = 0; i < marks.length; i++){
        sum += marks[i];
    }

    return sum / marks.length;
}


for(let i = 0; i < students.length; i++){
    let avg = calculateAverage(students[i].marks);

    console.log("Name:", students[i].name);
    console.log("Average Marks:", avg);
    console.log("----------------------");
}