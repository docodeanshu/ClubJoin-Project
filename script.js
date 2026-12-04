let students = JSON.parse(
    localStorage.getItem("students")
) || [];

const form = document.getElementById("registrationForm");

const studentList = document.getElementById("studentList");

const total = document.getElementById("total");

const message = document.getElementById("message");

// Animate a number counting up
function animateCount(element, target) {

    let start = parseInt(element.textContent) || 0;

    if (start === target) {
        element.textContent = target;
        return;
    }

    let steps = 20;
    let step = 0;

    let timer = setInterval(function() {
        step++;
        element.textContent =
            Math.round(start + (target - start) * (step / steps));

        if (step >= steps) {
            clearInterval(timer);
            element.textContent = target;
        }
    }, 30);
}

// Display registered students

function displayStudents() {

    studentList.innerHTML = "";

    animateCount(total, students.length);

    if (students.length === 0) {
        studentList.innerHTML =
            "<p>No registrations yet. Be the first!</p>";
        return;
    }

    students.forEach(function(student, index) {

        let card = document.createElement("div");
        card.className = "student-card";
        card.style.animationDelay = (index * 0.06) + "s";

        let heading = document.createElement("h3");
        heading.textContent = student.name;

        let dept = document.createElement("p");
        dept.textContent = "Department: " + student.department;

        let email = document.createElement("p");
        email.textContent = "Email: " + student.email;

        let club = document.createElement("p");
        club.textContent = "Club: " + student.club;

        card.appendChild(heading);
        card.appendChild(dept);
        card.appendChild(email);
        card.appendChild(club);

        studentList.appendChild(card);

    });
}

// Registration form

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let department =
        document.getElementById("department").value;

    let email =
        document.getElementById("email").value.trim();

    let club =
        document.getElementById("club").value;

    let emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        message.style.color = "red";

        message.textContent = "Please enter a valid email!";

        return;
    }

    if (club === "") {

        message.style.color = "red";

        message.textContent = "Please select a club!";

        return;
    }

    let student = {
        name: name,
        department: department,
        email: email,
        club: club
    };

    students.push(student);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();

    message.style.color = "green";

    message.textContent =
        "Registration successful! Welcome to the community.";

    form.reset();

});

// Club selection buttons

let joinButtons = document.querySelectorAll(".join-button");

joinButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let selectedClub = button.getAttribute("data-club");

        document.getElementById("club").value = selectedClub;

        document.getElementById("register").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// ---------- Visual effects ----------

// Navbar gets a shadow after scrolling
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function() {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// Ripple effect on buttons
document.querySelectorAll(".join-button, .submit-button")
    .forEach(function(button) {

        button.addEventListener("click", function(e) {

            let rect = button.getBoundingClientRect();
            let size = Math.max(rect.width, rect.height);

            let ripple = document.createElement("span");
            ripple.className = "ripple";
            ripple.style.width = ripple.style.height = size + "px";
            ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
            ripple.style.top = (e.clientY - rect.top - size / 2) + "px";

            button.appendChild(ripple);

            setTimeout(function() {
                ripple.remove();
            }, 600);
        });
    });

// Theme switcher (light / dark)
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("span");

function applyThemeIcon() {
    let dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeIcon.textContent = dark ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-pressed", dark);
}

themeToggle.addEventListener("click", function() {

    let root = document.documentElement;
    let next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

    root.classList.add("theme-anim");
    root.setAttribute("data-theme", next);

    try {
        localStorage.setItem("theme", next);
    } catch (e) {}

    applyThemeIcon();

    themeToggle.classList.remove("spin");
    void themeToggle.offsetWidth;
    themeToggle.classList.add("spin");

    setTimeout(function() {
        root.classList.remove("theme-anim");
    }, 500);
});

applyThemeIcon();

// Scroll progress bar
const progress = document.getElementById("scrollProgress");

window.addEventListener("scroll", function() {
    let max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
});

// Spotlight that follows the mouse on club cards
document.querySelectorAll(".club-card").forEach(function(card) {
    card.addEventListener("mousemove", function(e) {
        let rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
        card.style.setProperty("--my", (e.clientY - rect.top) + "px");
    });
});

// Reveal sections and cards as they scroll into view
document.documentElement.classList.add("js");

const revealItems = document.querySelectorAll(".reveal, .club-card");

// stagger the club cards one after another
document.querySelectorAll(".club-card").forEach(function(card, i) {
    card.style.transitionDelay = (i * 0.1) + "s";
});

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

                // remove the stagger delay so hover feels instant later
                setTimeout(function() {
                    entry.target.style.transitionDelay = "";
                }, 1200);
            }

        });

    }, { threshold: 0.15 });

    revealItems.forEach(function(item) {
        observer.observe(item);
    });

} else {
    revealItems.forEach(function(item) {
        item.classList.add("visible");
    });
}

// Display saved registrations

displayStudents();
