const form = document.querySelector(".form");
const input = document.querySelector(".input");
const todosList = document.querySelector(".todos");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  const todoItem = createTodoElement(text);
  todosList.append(todoItem);

  input.value = "";
  input.focus();
});

function createTodoElement(text) {
  const li = document.createElement("li");
  li.className = "todo";

  li.innerHTML = `
    <div class="todo-text"></div>
    <div class="todo-actions">
      <button class="button-complete button" type="button">✔</button>
      <button class="button-delete button" type="button">✖</button>
    </div>
  `;

  li.querySelector(".todo-text").textContent = text;

  // Кнопка выполнения (✔)
  li.querySelector(".button-complete").addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Кнопка удаления (✖)
  li.querySelector(".button-delete").addEventListener("click", () => {
    li.remove();
  });

  return li;
}
