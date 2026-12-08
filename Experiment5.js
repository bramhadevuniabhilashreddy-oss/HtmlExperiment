
// (a) Array of Objects

const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
  
];


// (b) filter(), map(), reduce()

function displayStudents() {

    // Get selected department
    const selectedDept =
        document.getElementById("department").value;

    // 1. filter() - Filter students by department
    const filteredStudents = enrollments.filter(student => {
        return selectedDept === "All" ||
               student.department === selectedDept;
    });

    // Display student records
    let tableData = "";

    filteredStudents.forEach(student => {
        tableData += `
            <tr>
                <td>${student.studentName}</td>
                <td>${student.rollNumber}</td>
                <td>${student.courseName}</td>
                <td>${student.department}</td>
                <td>${student.status}</td>
            </tr>
        `;
    });

    document.getElementById("studentTable").innerHTML =
        tableData;

    // 2. map() - Display student names
    const studentNames = filteredStudents.map(student => {
        return student.studentName;
    });

    document.getElementById("studentNames").innerHTML =
        "Students: " + studentNames.join(", ");

    // JavaScript course students
    const jsStudents = filteredStudents
        .filter(student => student.courseName === "JavaScript")
        .map(student => student.studentName);

    document.getElementById("courseStudents").innerHTML =
        "JavaScript Students: " + jsStudents.join(", ");

    // 3. reduce() - Count enrolled JavaScript students
    const total = filteredStudents.reduce((count, student) => {

        if (student.courseName === "JavaScript" &&
            student.status === "Enrolled") {
            return count + 1;
        }

        return count;

    }, 0);

    document.getElementById("totalEnrollment").innerHTML =
        "Total Enrolled in JavaScript: " + total;
}

// Display records initially
displayStudents();
