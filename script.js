let form = document.getElementById("registrationForm");
let studentList = document.getElementById("studentList");
let total = document.getElementById("total");
let message = document.getElementById("message");

// get saved students, or start with an empty list
let students = JSON.parse(localStorage.getItem("students")) || [];

// show all students on the page
function showStudents() {
    total.textContent = students.length;

    if (students.length === 0) {
        return;
    }

    studentList.innerHTML = "";

    students.forEach(function (student) {
        studentList.innerHTML +=
            "<div class='student-card'>" +
            "<h3>" + student.name + "</h3>" +
            "<p>Department: " + student.department + "</p>" +
            "<p>Email: " + student.email + "</p>" +
            "<p>Club: " + student.club + "</p>" +
            "</div>";
    });
}

// register a student
form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop page reload

    students.push({
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        email: document.getElementById("email").value,
        club: document.getElementById("club").value
    });

    // save the list as text
    localStorage.setItem("students", JSON.stringify(students));

    showStudents();
    message.textContent = "Registration successful!";
    form.reset();
});

// Join Club buttons
document.querySelectorAll(".join-button").forEach(function (button) {
    button.addEventListener("click", function () {
        document.getElementById("club").value = button.getAttribute("data-club");
        document.getElementById("register").scrollIntoView();
    });
});

showStudents();