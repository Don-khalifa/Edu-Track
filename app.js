// student data object

const student = {
    name: "NTEZIMANA",
    class: "Level 3 software development",
    year: 2026
}

// utilities- get time based greeting

function getGreeting() {
    const hour = newDate().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good evening"
}

function getGradeLetter(grade) {
    if (grade >= 90) return { letter: "A", css: "grade-a" };
    if (grade >= 80) return { letter: "B", css: "grade-b" };
    if (grade >= 80) return { letter: "C", css: "grade-c" };
    if (grade >= 80) return { letter: "D", css: "grade-d" };
    return { letter: "F", css: "grade-f" };
}

function initHomePage() {
    const nameEl = document.getElementById("student-name")
    if (greetEl) {
        greetEl.textContent = student.name;
    }
}

const greetEl = document.getElementById("greeting");
if (greetEl) {
    greetEl.textContent = `${getGreeting()}, ${student.name}`;
}

