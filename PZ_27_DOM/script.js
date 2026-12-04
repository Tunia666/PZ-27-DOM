"use strict";

// 1. Поиск элементов
const pageTitle = document.querySelector("#page-title");
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const stats = document.querySelector("#stats");
const errorBox = document.querySelector("#error");

// Находим исходные карточки (ищем .task или просто все li внутри #task-list)
const getTasks = () => {
  const byClass = taskList.querySelectorAll(".task");
  return byClass.length > 0 ? byClass : taskList.querySelectorAll("li");
};

const initialTasks = getTasks();
console.log("Число исходных задач:", initialTasks.length);

// 2. Изменение заголовка и назначение data-id исходным карточкам
if (pageTitle) {
  pageTitle.textContent = "Список задач";
}

initialTasks.forEach((task, index) => {
  task.dataset.id = String(index + 1);
});

// 3. Подсчёт и вывод статистики
function updateStats() {
  const allTasks = Array.from(getTasks());
  const total = allTasks.length;
  const completed = allTasks.filter((task) => task.classList.contains("done")).length;
  const remaining = total - completed;

  if (stats) {
    stats.textContent = `Всего: ${total} | Выполнено: ${completed} | Осталось: ${remaining}`;
  }
}

// 4. Создание новой карточки
function createTask(text) {
  const li = document.createElement("li");
  li.className = "task";
  li.dataset.id = String(Date.now());

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  const btnGroup = document.createElement("div");
  btnGroup.className = "task-actions";

  const btnToggle = document.createElement("button");
  btnToggle.type = "button";
  btnToggle.className = "btn btn-toggle";
  btnToggle.dataset.action = "toggle";
  btnToggle.textContent = "Готово";

  const btnUp = document.createElement("button");
  btnUp.type = "button";
  btnUp.className = "btn btn-up";
  btnUp.dataset.action = "up";
  btnUp.textContent = "Наверх";

  const btnRemove = document.createElement("button");
  btnRemove.type = "button";
  btnRemove.className = "btn btn-remove";
  btnRemove.dataset.action = "remove";
  btnRemove.textContent = "Удалить";

  btnGroup.append(btnToggle, btnUp, btnRemove);
  li.append(span, btnGroup);

  return li;
}

// 5. Обработка отправки формы
if (taskForm) {
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (!text) {
      if (errorBox) {
        errorBox.textContent = "Пожалуйста, введите текст задачи.";
      }
      return;
    }

    if (errorBox) {
      errorBox.textContent = "";
    }

    const newTask = createTask(text);
    taskList.append(newTask);
    taskInput.value = "";

    updateStats();
  });
}

// 6. Делегирование кликов по списку задач
if (taskList) {
  taskList.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;

    const taskItem = btn.closest("li");
    if (!taskItem) return;

    // Определяем действие по data-action ИЛИ по тексту на кнопке (для исходных карточек)
    const action = btn.dataset.action;
    const btnText = btn.textContent.trim().toLowerCase();

    if (action === "toggle" || btnText === "готово") {
      taskItem.classList.toggle("done");
    } else if (action === "up" || btnText === "наверх") {
      taskList.prepend(taskItem);
    } else if (action === "remove" || btnText === "удалить") {
      taskItem.remove();
    }

    // 7. Обновление статистики после любого действия
    updateStats();
  });
}

// Первичное обновление статистики при загрузке
updateStats();
