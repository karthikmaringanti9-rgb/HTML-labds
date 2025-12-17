
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let preferences = JSON.parse(localStorage.getItem("preferences")) || {
    showCompleted: true
};

// DOM ELEMENTS
const taskInput = document.getElementById("taskText");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const showCompletedCheckbox = document.getElementById("showCompleted");
const loadDataBtn = document.getElementById("loadData");
const apiResult = document.getElementById("apiResult");
const errorBox = document.getElementById("errorBox");


showCompletedCheckbox.checked = preferences.showCompleted;
renderTasks();


addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (!text) return;

    const newTask = {
        id: Date.now(),
        text,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();

    taskInput.value = "";
    renderTasks();
});


function toggleTask(id) {
    tasks = tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks();
    renderTasks();
}


function renderTasks() {
    taskList.innerHTML = "";
    errorBox.textContent = "";

    const showCompleted = showCompletedCheckbox.checked;

    const filtered = tasks.filter(t =>
        showCompleted ? true : !t.completed
    );

    filtered.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span>${task.text}</span>
            <button onclick="toggleTask(${task.id})">Toggle</button>
        `;
        taskList.appendChild(li);
    });
}


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


showCompletedCheckbox.addEventListener("change", () => {
    preferences.showCompleted = showCompletedCheckbox.checked;
    localStorage.setItem("preferences", JSON.stringify(preferences));
    renderTasks();
});


loadDataBtn.addEventListener("click", async () => {
    apiResult.innerHTML = "";
    errorBox.textContent = "";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        data.forEach(item => {
            const box = document.createElement("div");
            box.style.border = "1px solid #ddd";
            box.style.padding = "10px";
            box.style.margin = "5px 0";
            box.innerHTML = `<strong>${item.title}</strong><p>${item.body}</p>`;
            apiResult.appendChild(box);
        });

    } catch (error) {
        errorBox.textContent = "Error: " + error.message;
    }
});

