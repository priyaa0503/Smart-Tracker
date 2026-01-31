let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let chart;

Notification.requestPermission();

function addTask() {
    const name = taskName.value.trim();
    const time = taskTime.value;

    if (!name || !time) {
        alert("Please enter task and time");
        return;
    }

    const task = {
        name,
        time,
        completed: false
    };

    tasks.push(task);
    save();
    scheduleReminder(task);
    render();

    taskName.value = "";
    taskTime.value = "";
}

function render() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "task-card completed" : "task-card";

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox" ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${index})">
                <span class="task-text">
                    ${task.name}
                    <small>⏰ ${task.time}</small>
                </span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${index})">🗑️</button>
        `;

        taskList.appendChild(li);
    });

    updateChart();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    save();
    render();
}

function deleteTask(index) {
    if (confirm("Delete this task?")) {
        tasks.splice(index, 1);
        save();
        render();
    }
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function scheduleReminder(task) {
    const now = new Date();
    const [h, m] = task.time.split(":");
    const reminderTime = new Date();
    reminderTime.setHours(h, m, 0);

    const delay = reminderTime - now;

    if (delay > 0) {
        setTimeout(() => {
            new Notification("⏰ Task Reminder", {
                body: task.name
            });
        }, delay);
    }
}

function updateChart() {
    const completed = tasks.filter(t => t.completed).length;
    const pending = tasks.length - completed;

    document.getElementById("doneCount").innerText = completed;
    document.getElementById("pendingCount").innerText = pending;

    if (chart) chart.destroy();

    chart = new Chart(progressChart, {
        type: "pie",
        data: {
            labels: ["Completed", "Pending"],
            datasets: [{
                data: [completed, pending]
            }]
        },
        options: {
            responsive: true
        }
    });
}

render();
const date = new Date();
document.getElementById("todayDate").innerText =
    date.toDateString();

