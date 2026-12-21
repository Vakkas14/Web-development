
$(document).ready(function () {
    const $messageBox = $("#messageBox");

    function showMessage(message) {
    $messageBox
        .stop(true, true)
        .hide()
        .text(message)
        .fadeIn(300);
    }


    // SECTION 1: BUBBLING AND PROPAGATION
    $("#parent").on("click", function () {
    console.log("Parent DIV was clicked!");
    showMessage("Parent DIV click event ran.");
    });

    $("#child").on("click", function (event) {
    console.log("Child BUTTON was clicked!");

    showMessage(
        "Child button clicked. stopPropagation() stopped the parent event."
    );

    // Stops the click event from moving to the parent DIV.
    event.stopPropagation();
    });

    
    // SECTION 2: REMOVING EVENT LISTENERS (.off)
    function handleScroll() {
    console.log("User is scrolling...");

    if ($(window).scrollTop() > 500) {
        $(window).off("scroll", handleScroll);

        console.log("Scroll listener removed!");
        showMessage(
        "You scrolled past 500px. The scroll listener was removed."
        );
    }
    }

    // Attach the scroll event listener.
    $(window).on("scroll", handleScroll);

    
    // SECTION 3: SINGLE-USE EVENT LISTENER (.one)
    $("#discount-btn").one("click", function () {
    console.log("20% Discount Applied!");

    $(this)
        .addClass("disabled")
        .text("Discount Claimed ✓");

    showMessage(
        "20% discount applied. This button will not work again."
    );
    });


    // SECTION 4: EVENT NAMESPACING
    const $submitBtn = $("#submit-btn");

    // Namespace: analytics
    $submitBtn.on("click.analytics", function () {
    console.log("Sending click data to Google Analytics...");
    showMessage("Order submitted. Analytics event sent.");
    });

    // Namespace: ui
    $submitBtn.on("click.ui", function () {
    console.log("Animating the button...");

    $(this)
        .stop(true, true)
        .animate(
        {
            opacity: 0.4
        },
        150
        )
        .animate(
        {
            opacity: 1
        },
        150
        );
    });

    $("#disable-animation-btn").on("click", function () {
    // Removes only the UI event listener.
    // The analytics listener still works.
    $submitBtn.off("click.ui");

    console.log("UI animations disabled, analytics still active.");
    showMessage(
        "UI animation removed. Analytics tracking remains active."
    );
    });


    // SECTION 5: PASSING CUSTOM DATA
    const userConfig = {
    userId: 9942,
    role: "Admin"
    };

    $("#profile-btn").on("click", userConfig, function (event) {
    // Access the custom data through event.data.
    const id = event.data.userId;
    const role = event.data.role;

    console.log(`Loading profile for User ${id}, role: ${role}`);

    showMessage(
        `Profile loaded: User ID ${id}, permissions: ${role}.`
    );
    });
});

