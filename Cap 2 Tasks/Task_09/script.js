
function calculateGrade() {

    let name = document.getElementById("name").value;
    let marks = Number(document.getElementById("marks").value);
    let grade;

    if (marks >= 90 && marks <= 100) {
        grade = "A+";
    }
    else if (marks >= 80 && marks < 90) {
        grade = "A";
    }
    else if (marks >= 70 && marks < 80) {
        grade = "B";
    }
    else if (marks >= 60 && marks < 70) {
        grade = "C";
    }
    else if (marks >= 40 && marks < 60) {
        grade = "D";
    }
    else if (marks >= 0 && marks < 40) {
        grade = "Fail";
    }
    else {
        grade = "Invalid Marks";
    }

    document.getElementById("result").innerHTML =
        "Student Name: " + name + "<br>Grade: " + grade;
}
