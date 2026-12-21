
// $() is jQuery's way to select HTML elements.
$(document).ready(function () {

    function updateTaskCount() {
    // Finds tasks that do NOT have the "completed" class.
    const remainingTasks = $(".task:not(.completed)").length;

    $("#taskCount").text(`${remainingTasks} task(s) remaining`);
    }

    function addTask() {
    const taskTitle = $("#taskInput").val().trim();

    if (taskTitle === "") {
        alert("Please enter a task.");
        return;
    }

    // Creates a new HTML task card.
    const newTask = `
        <li class="task">
        <span class="task-title">${taskTitle}</span>
        <button class="complete-btn">Complete</button>
        <button class="delete-btn">Delete</button>
        </li>
    `;

    // Add it to the list with a jQuery animation.
    $(newTask).hide().appendTo("#taskList").slideDown(300);

    // Clear and focus the input.
    $("#taskInput").val("").focus();

    updateTaskCount();
    }

    // Add task when the user clicks the button.
    $("#addButton").on("click", addTask);

    // Add task when the user presses Enter.
    $("#taskInput").on("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
    });

    // Event delegation:
    // Handles Complete buttons, including buttons created later.
    $("#taskList").on("click", ".complete-btn", function () {
    const task = $(this).closest(".task");

    task.toggleClass("completed");

    if (task.hasClass("completed")) {
        $(this).text("Undo");
    } else {
        $(this).text("Complete");
    }

    updateTaskCount();
    });

    // Deletes a task with a slide-up animation.
    $("#taskList").on("click", ".delete-btn", function () {
    $(this).closest(".task").slideUp(300, function () {
        $(this).remove();
        updateTaskCount();
    });
    });
});
