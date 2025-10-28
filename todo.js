const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const taskInfo = document.getElementById("taskInfo");
const taskDetails = document.getElementById("taskdetails");
// Delete all tasks
deleteAllBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
  taskInfo.textContent = "Select a task to see details here.";
});
// Show task details on click
taskList.addEventListener("click", (e) => {
  if (e.target.tagName === "SPAN") {
    taskInfo.textContent = `Task: ${e.target.textContent} - Status: ${e.target.parentElement.classList.contains("done") ? "Completed" : "Pending"}`;
  }
});
// Clear completed tasks
clearBtn.addEventListener("click", () => {
  const completedTasks = document.querySelectorAll(".done");
  completedTasks.forEach(task => task.remove());
});

// Add task when button clicked
addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.style.border = "none";
  deleteBtn.style.background = "none";
  deleteBtn.style.cursor = "pointer";

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";

  // delete button event
  deleteBtn.addEventListener("click", () => li.remove());

  // click on task text = toggle done
  span.addEventListener("click", () => li.classList.toggle("done"));
}
