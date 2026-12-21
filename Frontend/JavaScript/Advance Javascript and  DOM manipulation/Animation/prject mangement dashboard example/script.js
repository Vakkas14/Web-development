
// Object data: this could later come from an API/database.
const tasks = [
    {
    id: 1,
    title: "Design dashboard layout",
    priority: "high",
    completed: true
    },
    {
    id: 2,
    title: "Build task management component",
    priority: "high",
    completed: false
    },
    {
    id: 3,
    title: "Connect login form to API",
    priority: "medium",
    completed: false
    },
    {
    id: 4,
    title: "Update project documentation",
    priority: "low",
    completed: false
    }
];

// DOM selection
const taskList = document.getElementById("taskList");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressDescription = document.getElementById("progressDescription");
const filterButtons = document.querySelectorAll(".filter-btn");

const taskModal = document.getElementById("taskModal");
const openModalButton = document.getElementById("openModalButton");
const cancelButton = document.getElementById("cancelButton");
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskPriority = document.getElementById("taskPriority");
const toast = document.getElementById("toast");

let activeFilter = "all";

// Reusable function to show a temporary message.
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
    toast.classList.remove("show");
    }, 2500);
}

// Updates the animated progress bar.
function updateProgress() {
    const completedTasks = tasks.filter((task) => task.completed).length;
    const progress = Math.round((completedTasks / tasks.length) * 100);

    progressBar.style.width = `${progress}%`;
    progressText.textContent = `${progress}%`;
    progressDescription.textContent =
    `${completedTasks} of ${tasks.length} tasks completed.`;
}

// Creates one task card using JavaScript.
function createTaskElement(task, isNewTask = false) {
    const taskElement = document.createElement("article");

    taskElement.className = `task ${task.completed ? "completed" : ""}`;

    if (isNewTask) {
    taskElement.classList.add("new-task");
    }

    taskElement.innerHTML = `
    <div class="task-info">
        <p class="task-title">${task.title}</p>
        <span class="task-meta">Project task</span>
    </div>

    <span class="priority ${task.priority}">
        ${task.priority.toUpperCase()}
    </span>

    <button class="complete-btn">
        ${task.completed ? "Completed ✓" : "Complete"}
    </button>
    `;

    const completeButton = taskElement.querySelector(".complete-btn");

    if (task.completed) {
    completeButton.disabled = true;
    }

    // Event listener: the callback runs later, when the button is clicked.
    completeButton.addEventListener("click", () => {
    task.completed = true;

    // Adding a class triggers the CSS transition.
    taskElement.classList.add("completed");
    completeButton.textContent = "Completed ✓";
    completeButton.disabled = true;

    updateProgress();
    showToast(`"${task.title}" marked as completed.`);
    });

    return taskElement;
}

// Renders task cards according to the selected filter.
function renderTasks(newTaskId = null) {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "completed") return task.completed;
    if (activeFilter === "pending") return !task.completed;
    return true;
    });

    filteredTasks.forEach((task) => {
    const isNewTask = task.id === newTaskId;
    const taskElement = createTaskElement(task, isNewTask);
    taskList.appendChild(taskElement);
    });
}

// Filter buttons
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
        item.classList.remove("active");
    });

    button.classList.add("active");
    renderTasks();
    });
});

// Open modal
openModalButton.addEventListener("click", () => {
    taskModal.classList.add("show");
    taskTitle.focus();
});

// Close modal
cancelButton.addEventListener("click", () => {
    taskModal.classList.remove("show");
    taskForm.reset();
});

// Add a new task
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newTask = {
    id: Date.now(),
    title: taskTitle.value.trim(),
    priority: taskPriority.value,
    completed: false
    };

    tasks.push(newTask);

    activeFilter = "all";
    filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === "all");
    });

    renderTasks(newTask.id);
    updateProgress();

    taskModal.classList.remove("show");
    taskForm.reset();

    showToast("New task added successfully.");
});

// Close the modal when clicking outside its content.
taskModal.addEventListener("click", (event) => {
    if (event.target === taskModal) {
    taskModal.classList.remove("show");
    }
});

// Initial page render
renderTasks();
updateProgress();
