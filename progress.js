document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });


// Sample study data
const studyData = {
    hours: 18,
    completedTasks: 24,
    streak: 5,
    weeklyProgress: 75,

    weeklyActivity: [
        { day: "Mon", hours: 2 },
        { day: "Tue", hours: 3 },
        { day: "Wed", hours: 4 },
        { day: "Thu", hours: 2 },
        { day: "Fri", hours: 5 },
        { day: "Sat", hours: 1 },
        { day: "Sun", hours: 1 }
    ]
};


// Display statistics
document.getElementById("studyHours").textContent =
    studyData.hours + "h";

document.getElementById("completedTasks").textContent =
    studyData.completedTasks;

document.getElementById("studyStreak").textContent =
    studyData.streak + " Days 🔥";

document.getElementById("weeklyProgress").textContent =
    studyData.weeklyProgress + "%";


// Generate weekly chart
const chart = document.getElementById("weeklyChart");

studyData.weeklyActivity.forEach(item => {

    const column = document.createElement("div");
    column.classList.add("chart-column");

    const bar = document.createElement("div");
    bar.classList.add("chart-bar");

    bar.style.height = (item.hours / 5) * 150 + "px";

    bar.title = item.hours + " study hours";

    const label = document.createElement("span");
    label.textContent = item.day;

    column.appendChild(bar);
    column.appendChild(label);

    chart.appendChild(column);

});


// Study goals
const dailyGoal = 60;
const weeklyGoal = studyData.weeklyProgress;

document.getElementById("dailyPercent").textContent =
    dailyGoal + "%";

document.getElementById("dailyBar").style.width =
    dailyGoal + "%";

document.getElementById("weeklyPercent").textContent =
    weeklyGoal + "%";

document.getElementById("weeklyBar").style.width =
    weeklyGoal + "%";