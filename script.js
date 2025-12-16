const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", renderTasks);

// Fetch tasks
function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Save tasks
function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task
function addTask() {
    if (taskInput.value.trim() === "") return;

    const task = {
        text: taskInput.value,
        date: dateInput.value,
        completed: false
    };

    const tasks = getTasks();
    tasks.push(task);
    saveTasks(tasks);

    taskInput.value = "";
    dateInput.value = "";

    renderTasks();
}

// Render tasks
function renderTasks() {
    taskList.innerHTML = "";
    const tasks = getTasks();

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <div class="task-top">
                <span>${task.text}</span>
                <div class="task-actions">
                    <button class="complete" onclick="toggleTask(${index})">✔</button>
                    <button class="edit" onclick="editTask(${index})">✏</button>
                    <button class="delete" onclick="deleteTask(${index})">✖</button>
                </div>
            </div>
            <small>📅 ${task.date || "No due date"}</small>
        `;

        taskList.appendChild(li);
    });
}

// Toggle complete
function toggleTask(index) {
    const tasks = getTasks();
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    renderTasks();
}

// Edit task
function editTask(index) {
    const tasks = getTasks();
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText;
        saveTasks(tasks);
        renderTasks();
    }
}

// Delete task
function deleteTask(index) {
    const tasks = getTasks();
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTasks();
}

// Clear completed
function clearCompleted() {
    let tasks = getTasks();
    tasks = tasks.filter(task => !task.completed);
    saveTasks(tasks);
    renderTasks();
}
