let subjects = [];
let streak = localStorage.getItem("streak") || 0;
let completedDays = localStorage.getItem("completedDays") || 0;

document.getElementById("streakDisplay").innerText =
    `🔥 Study Streak: ${streak} days`;

function toggleMode() {
    document.body.classList.toggle("light-mode");
}

function addSubject() {
    const name = document.getElementById("subjectName").value;
    const difficulty = document.getElementById("difficulty").value;
    if (!name) return;

    subjects.push({ name, difficulty });
    document.getElementById("subjectList").innerHTML +=
        `<li>${name} (Difficulty: ${difficulty})</li>`;
}

function generatePlan() {
    const examDate = new Date(document.getElementById("examDate").value);
    const today = new Date();
    const daysLeft = Math.ceil((examDate - today)/(1000*60*60*24));

    document.getElementById("countdown").innerText =
        `⏳ ${daysLeft} days remaining`;

    initCalendar();
    generateQuote();
}

function initCalendar() {
    const calendarEl = document.getElementById("calendar");

    const calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        events: subjects.map(sub => ({
            title: "Study " + sub.name,
            start: new Date().toISOString().split("T")[0]
        }))
    });

    calendar.render();
}

function markComplete() {
    completedDays++;
    streak++;
    localStorage.setItem("completedDays", completedDays);
    localStorage.setItem("streak", streak);

    document.getElementById("streakDisplay").innerText =
        `🔥 Study Streak: ${streak} days`;

    updateChart();
}

function updateChart() {
    const ctx = document.getElementById("progressChart").getContext("2d");

    new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Progress"],
            datasets: [{
                label: "Completed Days",
                data: [completedDays]
            }]
        }
    });
}

function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text("AI Study Plan", 10, 10);

    subjects.forEach((sub, i) => {
        doc.text(`${sub.name} - Difficulty ${sub.difficulty}`, 10, 20 + (i*10));
    });

    doc.save("study_plan.pdf");
}

function generateQuote() {
    const quotes = [
        "Small progress is still progress.",
        "Consistency beats motivation.",
        "Discipline equals freedom.",
        "Focus today, success tomorrow."
    ];

    const random = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById("quote").innerText = random;
}

updateChart();
generateQuote();
