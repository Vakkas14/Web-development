$(document).ready(function () {
  // 1. Using .on() for click events
  $("#btn").on("click", function () {
    $("#message").text("Welcome! You clicked the button.");
  });

  // 2. Keyup event: runs each time the user types
  $("#nameInput").on("keyup", function () {
    console.log("Current value:", $(this).val());
  });

  // 3. Hover event: changes input background color
  $("#nameInput").hover(
    function () {
      $(this).css("background", "#fef9c3");
    },
    function () {
      $(this).css("background", "");
    }
  );

  // 4. Event delegation for selecting a fruit
  // Works for existing AND newly added fruits.
  $("#fruitList").on("click", "li", function (event) {
    // Do not select the fruit when user clicks Delete.
    if ($(event.target).hasClass("deleteButton")) {
      return;
    }

    $(this).toggleClass("selected");
  });

  // 5. Add a new fruit dynamically
  $("#addItem").on("click", function () {
    const newFruit = `
      <li>
        <span>Mango</span>
        <button class="deleteButton">Delete</button>
      </li>
    `;

    // hide() → append() → slideDown() creates an animation
    $(newFruit)
      .hide()
      .appendTo("#fruitList")
      .slideDown(300);

    $("#message").text("Mango added successfully.");
  });

  // 6. Delete functionality using event delegation
  $("#fruitList").on("click", ".deleteButton", function (event) {
    // Stops click from also selecting the parent <li>.
    event.stopPropagation();

    const fruitName = $(this).siblings("span").text();

    // Animation first, then remove the element from HTML.
    $(this)
      .closest("li")
      .slideUp(250, function () {
        $(this).remove();
      });

    $("#message").text(`${fruitName} deleted successfully.`);
  });
});
