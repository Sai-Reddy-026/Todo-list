
import {
    getAllTasks,
    addTask,
    deleteTask,
    toggleTask,
    editTask
} from "./tasks.js";

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const searchInput = document.getElementById("searchInput");
const filterTasks = document.getElementById("filterTasks");
const emptyMessage = document.getElementById("emptyMessage");

function renderTasks() {
    const allTasks = getAllTasks();

    const searchValue = searchInput.value.toLowerCase();
    const filterValue = filterTasks.value;

    const filteredTasks = allTasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchValue);

        const matchesFilter =
            filterValue === "all" ||
            (filterValue === "completed" && task.completed) ||
            (filterValue === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    taskList.innerHTML = "";

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        li.className = task.completed
            ? "task-item completed"
            : "task-item";

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.title;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", () => {
            toggleTask(task.id);
            renderTasks();
        });

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", () => {
            const newTitle = prompt("Edit your task:", task.title);

            if (newTitle && newTitle.trim()) {
                editTask(task.id, newTitle.trim());
                renderTasks();
            }
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
            renderTasks();
        });

        actions.append(completeBtn, editBtn, deleteBtn);
        li.append(taskText, actions);

        taskList.appendChild(li);
    });

    const completedCount = allTasks.filter(task => task.completed).length;

    totalTasks.textContent = allTasks.length;
    completedTasks.textContent = completedCount;
    pendingTasks.textContent = allTasks.length - completedCount;

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";
}

addTaskBtn.addEventListener("click", () => {
    const title = taskInput.value.trim();

    if (!title) {
        alert("Please enter a task.");
        return;
    }

    addTask(title);
    taskInput.value = "";
    renderTasks();
});

taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTaskBtn.click();
    }
});

searchInput.addEventListener("input", renderTasks);
filterTasks.addEventListener("change", renderTasks);

renderTasks();
