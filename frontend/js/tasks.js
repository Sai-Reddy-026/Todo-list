
import { getTasks, saveTasks } from "./storage.js";

let tasks = getTasks();

export function getAllTasks() {
    return tasks;
}

export function addTask(title) {
    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
    saveTasks(tasks);

    return newTask;
}

export function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks(tasks);
}

export function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks(tasks);
}

export function editTask(id, newTitle) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                title: newTitle
            };
        }

        return task;
    });

    saveTasks(tasks);
}
