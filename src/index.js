import "./style.css";

import { ProjectManager } from "./projects.js";
import { loadCreatedTasks, renderTasks } from "./tasks.js";
import { initProjectModal, renderProjectsList } from "./projects-dom.js";

document.addEventListener("DOMContentLoaded", () => {
  // Render sidebar projects on load
  renderProjectsList(renderTasks);

  // Initialize project modal logic
  initProjectModal({
    onSubmit: (title) => {
      ProjectManager.addProject(title);
      renderProjectsList(renderTasks);
      renderTasks();
    },
  });

  // Hook up sidebar add button
  const addProjectBtn = document.querySelector(".add-project");
  const addProjectDialog = document.getElementById("addProjectDialog");
  addProjectBtn?.addEventListener("click", () => {
    addProjectDialog.showModal();
  });

  // Load generated content
  loadCreatedTasks();
});
