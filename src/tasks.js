import { ProjectManager } from "./projects.js";
import { formatDueDate, isTaskOverdue } from "./date-utils.js";
import {
  initAddTaskModal,
  showAddTaskModal,
  showEditTaskModal,
  initTaskDetailsModal,
  showTaskDetailsModal,
} from "./tasks-dom.js";
import { format } from "date-fns";

// Main Constructor Class module
class Task {
  constructor(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.isComplete = false;
  }

  // Instance Method to toggle task completion status
  toggleComplete() {
    this.isComplete = !this.isComplete;
  }
}

// Static Manager Class module
class TaskManager {
  static get allTasks() {
    return ProjectManager.currentProject.tasks;
  }

  // Create & Add Methods
  static addTask(title, description, dueDate, priority) {
    const task = new Task(title, description, dueDate, priority);
    ProjectManager.currentProject.addTask(task);
    return task;
  }

  // Edit & Update Methods
  static updateTask(index, updatedData) {
    const updatedTask = new Task(
      updatedData.title,
      updatedData.description,
      updatedData.dueDate,
      updatedData.priority
    );
    ProjectManager.currentProject.updateTask(index, updatedTask);
  }

  // Delete method
  static deleteTask(index) {
    ProjectManager.currentProject.deleteTask(index);
  }
}

// Get main content element
function getMainElement() {
  return document.getElementById("content");
}

// Render available tasks for current active project
function renderTasks() {
  // Cache and clear
  const mainContent = getMainElement();
  if (!mainContent) return;
  mainContent.replaceChildren();
  const currentProject = ProjectManager.currentProject;

  // Active project title
  const projectTitle = document.createElement("h2");
  projectTitle.textContent = currentProject.title;
  mainContent.appendChild(projectTitle);

  // Add taks button
  const addTaskButton = document.createElement("button");
  addTaskButton.textContent = "Add Task";
  mainContent.appendChild(addTaskButton);

  // Project task list
  const taskList = document.createElement("ul");
  TaskManager.allTasks.forEach((task, index) => {
    const listItem = document.createElement("li");
    const overdue = isTaskOverdue(task.dueDate, task.isComplete);
    if (overdue) {
      listItem.classList.add("task-overdue");
    }

    // Formatted task details string
    const formattedDate = formatDueDate(task.dueDate);
    const dueDateLabel = overdue ? `${formattedDate} (Overdue)` : formattedDate;
    const taskDetails = document.createElement("span");
    taskDetails.textContent = `${task.title} | ${task.description} | ${dueDateLabel} | ${task.priority}`;

    // Edit button operation
    const editButton = document.createElement("button");
    editButton.textContent = "✏️";
    editButton.addEventListener("click", () => {
      showEditTaskModal(task, index);
    });

    // Delete button operation
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "❌";
    deleteButton.addEventListener("click", () => {
      TaskManager.deleteTask(index);
      renderTasks();
    });

    // Details button operation
    const detailsButton = document.createElement("button");
    detailsButton.textContent = "ℹ️";
    detailsButton.addEventListener("click", () => {
      showTaskDetailsModal(task);
    });

    // DOM manipulation handling
    listItem.appendChild(taskDetails);
    listItem.appendChild(editButton);
    listItem.appendChild(deleteButton);
    listItem.appendChild(detailsButton);
    taskList.appendChild(listItem);
  });
  mainContent.appendChild(taskList);

  // Button event handling
  addTaskButton.addEventListener("click", () => {
    showAddTaskModal();
  });
}

// Load initial default project tasks
function loadCreatedTasks() {
  // Create some default tasks only if there are none
  if (TaskManager.allTasks.length === 0) {
    TaskManager.addTask(
      "Trash disposal",
      "Take out the organic and dry waste",
      "2026-05-19",
      "Low",
    );
    TaskManager.addTask(
      "Week groceries",
      "Create a list of groceries to buy",
      "2026-05-16",
      "High",
    );
  }

  renderTasks();
  initTaskDetailsModal();

  // Initialize modal handlers
  initAddTaskModal({
    onSubmit: (task) => {
      if (task.editingIndex !== null) {
        TaskManager.updateTask(task.editingIndex, task);
      } else {
        TaskManager.addTask(
          task.title,
          task.description,
          task.dueDate,
          task.priority
        );
      }
      renderTasks();
    },
  });
}

export {
  Task,
  TaskManager,
  loadCreatedTasks,
  renderTasks
};
