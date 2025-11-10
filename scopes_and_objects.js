let globalCount = 0;

function localScopeDemo() {
    let localCount = 10;
    console.log("Local Count:", localCount);
}

function modifyCounts() {
    globalCount += 1;
    console.log("Modified Global Count:", globalCount);
}

function Student(firstname,lastname, age, grade) {
    this.firstname= firstname;
    this.lastname = lastname;
    this.age = age;
    this.grade = grade;
}

let student1 = new Student("Alice", "Fynn" , 20, "A");
let student2 = new Student("Bob", "Smith", 22, "B");
let student3 = new Student("Charlie", "Jones", 19, "D");
let students = [student1, student2, student3];

let classroom = {
    students: students,
    teacher: "Ms. Smith",
    subject: "Math"
};

// TODO: Create an object literal with nested properties

let instrument={
    Ruler :{ 
        Breadth: "0.5cm",
        Width: "0.2cm",
        Length: "30cm",
        Color: "transparent" 
        }
};  
console.log(JSON.stringify(instrument, null, 2));
console.log("Global Count:", globalCount);
localScopeDemo();
modifyCounts();
console.log("Classroom Object:", classroom);

