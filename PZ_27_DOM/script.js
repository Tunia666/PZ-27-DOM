"use strict";

const pageTitle = document.querySelector("#page-title");
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const statsContainer = document.querySelector("#stats");
const errorMessage = document.querySelector("#error");

const initialTasks = taskList.querySelectorAll(".task");
console.log("Количество исходных задач:", initialTasks.length);

if (pageTitle) {
  pageTitle.textContent = "Интерактивный планировщик задач";
}

let nextTaskId = 1;
initialTasks.forEach((task) => {
  task.setAttribute("data-id", nextTaskId++);
});

function updateStats() {
  const allTasks = taskList.querySelectorAll(".task");
  const total = allTasks.length;
  const completed = taskList.querySelectorAll(".task.done").length;
  const remaining = total - completed;

  statsContainer.textContent = `Всего: ${total} | Выполнено: ${completed} | Осталось: ${remaining}`;
}

function createTask(text) {
  const li = document.createElement("li");
  li.className = "task";
  li.setAttribute("data-id", nextTaskId++);

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const doneBtn = document.createElement("button");
  doneBtn.type = "button";
  doneBtn.textContent = "Готово";
  doneBtn.setAttribute("data-action", "toggle");

  const upBtn = document.createElement("button");
  upBtn.type = "button";
  upBtn.textContent = "Наверх";
  upBtn.setAttribute("data-action", "up");

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.textContent = "Удалить";
  removeBtn.setAttribute("data-action", "remove");

  actions.append(doneBtn, upBtn, removeBtn);
  li.append(span, actions);

  return li;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (!text) {
    errorMessage.textContent = "Ошибка: введите текст задачи!";
    return;
  }

  errorMessage.textContent = "";

  const newTask = createTask(text);
  taskList.append(newTask);

  taskInput.value = "";
  taskInput.focus();

  updateStats();
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const task = button.closest(".task");
  if (!task) return;

  const action = button.dataset.action;

  if (action === "toggle") {
    task.classList.toggle("done");
  } else if (action === "up") {
    taskList.prepend(task);
  } else if (action === "remove") {
    task.remove();
  }

  updateStats();
});

updateStats();