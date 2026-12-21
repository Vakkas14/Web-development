// Select HTML elements using DOM
    const taskSummary = document.getElementById("taskSummary");
    const completeButtons = document.querySelectorAll(".completeButton");
    const resetButton = document.getElementById("resetButton");

    // Mark an individual task as completed
    completeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const task = button.parentElement;
        const taskName = task.querySelector(".taskName");

        // Add CSS class to change task style
        task.classList.add("completed");

        // Change button text and style
        button.textContent = "Completed ✓";
        button.disabled = true;
        button.style.backgroundColor = "#36a269";
        button.style.cursor = "not-allowed";

        // Update remaining task count
        const completedTasks = document.querySelectorAll(".completed").length;
        const remainingTasks = completeButtons.length - completedTasks;

        taskSummary.textContent = `You have ${remainingTasks} task(s) remaining.`;

        console.log(`${taskName.textContent} completed.`);
      });
    });

    // Reset all tasks
    resetButton.addEventListener("click", () => {
      completeButtons.forEach((button) => {
        const task = button.parentElement;

        // Remove completed style
        task.classList.remove("completed");

        // Restore button
        button.textContent = "Mark Complete";
        button.disabled = false;
        button.style.backgroundColor = "";
        button.style.cursor = "";
      });

      // Restore initial task count
      taskSummary.textContent = `You have ${completeButtons.length} task(s) remaining.`;
    });