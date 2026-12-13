// STUDENT SUBJECT REGISTRATION SYSTEM

const subjects = [
    {
        code: "IT101",
        name: "Introduction to Computing",
        units: 3,
        schedule: "Monday 8:00-10:00",
        capacity: 2
    },
    {
        code: "IT102",
        name: "Programming 1",
        units: 3,
        schedule: "Monday 10:00-12:00",
        capacity: 2
    },
    {
        code: "IT103",
        name: "Computer Systems",
        units: 3,
        schedule: "Tuesday 8:00-10:00",
        capacity: 2
    },
    {
        code: "IT104",
        name: "Networking 1",
        units: 3,
        schedule: "Wednesday 8:00-10:00",
        capacity: 2
    },
    {
        code: "IT105",
        name: "Web Development",
        units: 3,
        schedule: "Thursday 8:00-10:00",
        capacity: 2
    },
    {
        code: "IT106",
        name: "Database Management",
        units: 3,
        schedule: "Friday 8:00-10:00",
        capacity: 2
    }
];

// Load saved data
let registered = JSON.parse(
    localStorage.getItem("registeredSubjects") || "[]"
);

let studentName =
    localStorage.getItem("studentName") || "";

// HTML elements
const subjectList = document.getElementById("subjectList");
const registeredList = document.getElementById("registeredList");
const message = document.getElementById("message");
const studentInput = document.getElementById("studentName");

// Show message
function showMessage(text) {
    message.textContent = text;
    message.style.display = "block";

    setTimeout(() => {
        message.style.display = "none";
    }, 3000);
}

// Save student name
document.getElementById("saveNameBtn")
    .addEventListener("click", function() {

        const name = studentInput.value.trim();

        if (name === "") {
            showMessage("Please enter your name.");
            return;
        }

        studentName = name;

        localStorage.setItem("studentName", studentName);

        showMessage("Welcome, " + studentName + "!");
    });

// Display subjects
function displaySubjects() {

    subjectList.innerHTML = "";

    subjects.forEach(subject => {

        const isRegistered = registered.includes(subject.code);

        const card = document.createElement("div");
        card.className = "subject-card";

        card.innerHTML = `
            <p>${subject.code}</p>
            <h3>${subject.name}</h3>
            <p>Units: ${subject.units}</p>
            <p>Schedule: ${subject.schedule}</p>
            <p>Class Capacity: ${subject.capacity}</p>
            <button ${isRegistered ? "disabled" : ""}
                onclick="registerSubject('${subject.code}')">
                ${isRegistered ? "Already Registered" : "Register Subject"}
            </button>
        `;

        subjectList.appendChild(card);
    });
}

// Register subject
function registerSubject(code) {

    if (!studentName) {
        showMessage("Please save your name first.");
        return;
    }

    const subject = subjects.find(s => s.code === code);

    if (!subject) return;

    if (registered.includes(code)) {
        showMessage("Already registered!");
        return;
    }

    // Check schedule conflict
    const conflict = registered.some(registeredCode => {
        const existing = subjects.find(
            s => s.code === registeredCode
        );

        return existing &&
            existing.schedule === subject.schedule;
    });

    if (conflict) {
        showMessage("Schedule conflict!");
        return;
    }

    // Register subject
    registered.push(code);

    saveData();
    updateWebsite();

    showMessage("Subject registered successfully!");
}

// Display registered subjects
function displayRegistered() {

    registeredList.innerHTML = "";

    if (registered.length === 0) {
        registeredList.innerHTML =
            "<p>No registered subjects yet.</p>";
        return;
    }

    registered.forEach(code => {

        const subject = subjects.find(s => s.code === code);

        if (!subject) return;

        const item = document.createElement("div");
        item.className = "registered-item";

        item.innerHTML = `
            <h3>${subject.name}</h3>
            <p>${subject.code} | ${subject.units} Units</p>
            <p>${subject.schedule}</p>
            <button class="drop-btn"
                onclick="dropSubject('${subject.code}')">
                Drop Subject
            </button>
        `;

        registeredList.appendChild(item);
    });
}

// Drop subject
function dropSubject(code) {

    registered = registered.filter(item => item !== code);

    saveData();
    updateWebsite();

    showMessage("Subject dropped successfully.");
}

// Save data
function saveData() {

    localStorage.setItem(
        "registeredSubjects",
        JSON.stringify(registered)
    );
}

// Update dashboard
function updateDashboard() {

    document.getElementById("availableCount").textContent =
        subjects.length;

    document.getElementById("registeredCount").textContent =
        registered.length;

    const units = registered.reduce((total, code) => {
        const subject = subjects.find(s => s.code === code);
        return total + (subject ? subject.units : 0);
    }, 0);

    document.getElementById("totalUnits").textContent = units;
}

// Update website
function updateWebsite() {
    displaySubjects();
    displayRegistered();
    updateDashboard();
}

// Load saved name
studentInput.value = studentName;

// Start system
updateWebsite();