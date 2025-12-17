let taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


tasks.forEach(task => createTask(task.text, task.completed));

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    createTask(taskText, false);
    tasks.push({ text: taskText, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
}

function createTask(text, completed) {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = text;
    if (completed) span.classList.add("completed");

    span.onclick = () => {
        span.classList.toggle("completed");
        updateStorage();
    };

    let deleteBtn = document.createElement("span");
    deleteBtn.textContent = "❌";
    deleteBtn.className = "action-btn";
    deleteBtn.onclick = () => {
        li.remove();
        updateStorage();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function updateStorage() {
    let updatedTasks = [];
    document.querySelectorAll("li").forEach(li => {
        updatedTasks.push({
            text: li.querySelector("span").textContent,
            completed: li.querySelector("span").classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
}
