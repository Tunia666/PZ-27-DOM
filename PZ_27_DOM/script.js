"use strict";

const pageTitle = document.querySelector("#page-title");
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const stats = document.querySelector("#stats");
const error = document.querySelector("#error");

pageTitle.textContent = "Планировщик задач на сегодня";

let nextId = 1;
const initialTasks = taskList.querySelectorAll(".task");
initialTasks.forEach((task) => {
  task.dataset.id = String(nextId++);
});

function updateStats() {
  const total = taskList.querySelectorAll(".task").length;
  const done = taskList.querySelectorAll(".task.done").length;
  const remaining = total - done;

  stats.textContent = `Всего: ${total} · Выполнено: ${done} · Осталось: ${remaining}`;
}

function createActionButton(action, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  button.textContent = label;
  return button;
}

function createTask(text) {
  const li = document.createElement("li");
  li.className = "task";
  li.dataset.id = String(nextId++);

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  const actions = document.createElement("div");
  actions.className = "actions";

  const toggleBtn = createActionButton("toggle", "Готово");
  const upBtn = createActionButton("up", "Наверх");
  const removeBtn = createActionButton("remove", "Удалить");

  actions.append(toggleBtn, upBtn, removeBtn);
  li.append(span, actions);

  return li;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (!text) {
    error.textContent = "Введите текст задачи (пробелы не считаются).";
    taskInput.focus();
    return;
  }

  error.textContent = "";
  const newTask = createTask(text);
  taskList.append(newTask);

  taskForm.reset();
  taskInput.focus();
  updateStats();
});

taskList.addEventListener("click", (event) => {
  const actionBtn = event.target.closest("button[data-action]");
  if (!actionBtn) return;

  const taskItem = actionBtn.closest(".task");
  if (!taskItem) return;

  const action = actionBtn.dataset.action;

  if (action === "toggle") {
    const isDone = taskItem.classList.toggle("done");
    actionBtn.textContent = isDone ? "Вернуть" : "Готово";
  } else if (action === "up") {
    const prevTask = taskItem.previousElementSibling;
    if (prevTask) {
      prevTask.before(taskItem);
    }
  } else if (action === "remove") {
    taskItem.remove();
  }

  updateStats();
});

updateStats();
