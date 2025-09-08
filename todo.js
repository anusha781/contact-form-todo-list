// Set main heading from date saved in contact form
let heading = document.getElementById("mainHeading");
let dateHeading = localStorage.getItem("firstTask");
if (dateHeading) {
  heading.textContent = new Date(dateHeading).toDateString();
  heading.classList.add("main-heading");
  localStorage.removeItem("firstTask");
}

let todoList = document.getElementById("todoList");

function addTask() {
  let input = document.getElementById("todoInput");
  let task = input.value.trim();
  if (!task) return;
  addTaskToList(task);
  input.value = "";
}

function addTaskToList(task) {
  let li = document.createElement("li");
  li.style.display = "flex";
  li.style.alignItems = "center";
  li.style.justifyContent = "space-between";

  // Left part: checkbox + task text
  let leftDiv = document.createElement("div");
  leftDiv.style.display = "flex";
  leftDiv.style.alignItems = "center";
  leftDiv.style.flex = "1";

  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.style.width = "18px";
  checkbox.style.height = "18px";
  checkbox.style.flexShrink = "0";

  let span = document.createElement("span");
  span.textContent = task;
  span.style.marginLeft = "10px";
  span.style.wordBreak = "break-word";
  span.style.flexGrow = "1";

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    } else {
      span.style.textDecoration = "none";
      span.style.color = "black";
    }
  });

  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);

  // Delete button
  let del = document.createElement("button");
  del.textContent = "X";
  del.classList.add("delete-btn");
  del.onclick = () => li.remove();

  li.appendChild(leftDiv);
  li.appendChild(del);
  todoList.prepend(li);
}