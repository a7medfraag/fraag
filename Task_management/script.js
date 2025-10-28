// Select elements
const taskTitle = document.getElementById("taskTitle");
const assignedTo = document.getElementById("assignedTo");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const addTaskBtn = document.getElementById("addTaskBtn");
const tasksContainer = document.getElementById("tasksContainer");
const filterStatus = document.getElementById("filterStatus");
const filterPriority = document.getElementById("filterPriority");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editingTaskId = null; // track which task is being edited

// Add Task
addTaskBtn.addEventListener("click", () => {
  const title = taskTitle.value.trim();
  if (!title) return alert("Please enter a task title");

  const task = {
    id: Date.now(),
    title,
    assignedTo: assignedTo.value.trim() || "Unassigned",
    dueDate: dueDate.value || "No date",
    priority: priority.value,
  };
  if (editingTaskId) {
    tasks = tasks.map(t => t.id === editingTaskId ? { ...t, ...task, id: editingTaskId } : t);
    editingTaskId = null;
  } else {
    const new_task = { 
        id: Date.now(),
        ...task,
        status: "Pending"
      };
    tasks.push(new_task);
    };
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
  clearForm();
});

// Render Tasks
function renderTasks() {
  tasksContainer.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `
      <div class="task-info">
        <strong>${task.title}</strong> 
        <p>👤 ${task.assignedTo} | ⏰ ${task.dueDate} | 🔥 ${task.priority}</p>
      </div>
      <div class="task-actions">
        <button onclick="toggleStatus(${task.id})">${task.status === "Pending" ? "✅ Done" : "↩️ Undo"}</button>
        <button onclick="editTask(${task.id})">✏️</button>
        <button onclick="deleteTask(${task.id})">❌</button>
      </div>
    `;
    tasksContainer.appendChild(li);
  });
}
// Edit Task
function editTask(id) {
  const task = tasks.find(t => t.id === id);
  taskTitle.value = task.title;
  assignedTo.value = task.assignedTo;
  dueDate.value = task.dueDate;
  priority.value = task.priority;
  editingTaskId = id;
  addTaskBtn.textContent = "Update Task";
}
// Toggle Task Status
function toggleStatus(id) {
    tasks = tasks.map(t => {
      if (t.id === id) {
        return { ...t, status: t.status === "Pending" ? "Done" : "Pending" };
      }
        return t;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}
// Delete Task
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Clear form
function clearForm() {
  taskTitle.value = "";
  assignedTo.value = "";
  dueDate.value = "";
  priority.value = "medium";
  renderTasks();
}
// filter tasks
function filterTasks() {
  const status = filterStatus.value;
  const prio = filterPriority.value;
  let filteredTasks =[...tasks ];
  
  if (status !== "all") {
    filteredTasks = filteredTasks.filter(t => t.status.toLowerCase() === status.toLowerCase());
  }
  if (prio !== "all") {
    filteredTasks = filteredTasks.filter(t => t.priority.toLowerCase() === prio.toLowerCase());
  }
   
  renderTasks(filteredTasks);
}
filterStatus.addEventListener("change", filterTasks);
filterPriority.addEventListener("change", filterTasks);
// Load tasks when page loads
window.onload = renderTasks;
