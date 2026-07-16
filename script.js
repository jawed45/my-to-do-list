const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const themeToggle = document.getElementById("theme-toggle");

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = todoInput.value.trim();
  if (!value) return;
  addTodoItem(value);
  todoInput.value = "";
});

if (themeToggle) {
  const root = document.body;
  themeToggle.addEventListener("click", () => {
    const isLight = root.classList.toggle("light-theme");
    themeToggle.textContent = isLight ? "Dark Theme" : "Light Theme";
  });
}

function addTodoItem(text) {
  const item = document.createElement("li");
  item.className = "todo-item";

  const label = document.createElement("p");
  label.className = "text";
  label.textContent = text;

  const actions = document.createElement("div");
  actions.className = "todo-actions";

  const checkButton = document.createElement("button");
  checkButton.type = "button";
  checkButton.className = "check";
  checkButton.textContent = "Done";
  checkButton.addEventListener("click", () => {
    item.classList.toggle("completed");
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete";
  deleteButton.textContent = "Remove";
  deleteButton.addEventListener("click", () => {
    item.classList.add("removed");
    item.addEventListener("transitionend", () => item.remove(), { once: true });
  });

  actions.append(checkButton, deleteButton);
  item.append(label, actions);
  todoList.appendChild(item);

  requestAnimationFrame(() => {
    item.classList.add("visible");
  });
}
