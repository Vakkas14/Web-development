$(document).ready(function () {
    // Product data
    const productPrice = 2499;
    let quantity = 1;

    // Function updates the product quantity and total on the page
    function updateCart() {
    $("#quantity").text(quantity);
    $("#total").text(productPrice * quantity);
    }

    // EVENT LISTENER 1:
    // Runs when the user clicks the + button
    $("#increaseButton").on("click", function () {
    quantity++;
    updateCart();

    $("#message").text("Quantity increased.");
    });

    // EVENT LISTENER 2:
    // Runs when the user clicks the − button
    $("#decreaseButton").on("click", function () {
    if (quantity > 1) {
        quantity--;
        updateCart();

        $("#message").text("Quantity decreased.");
    } else {
        $("#message").text("Quantity cannot be less than 1.");
    }
    });

    // EVENT LISTENER 3:
    // Runs when the user clicks Add to Cart
    $("#addCartButton").on("click", function () {
    const totalAmount = productPrice * quantity;

    $("#message")
        .hide()
        .text(`${quantity} item(s) added to cart. Total: ₹${totalAmount}`)
        .fadeIn(300);

    $(this)
        .text("Added to Cart ✓")
        .prop("disabled", true);
    });

    // EVENT LISTENER 4:
    // Runs when a keyboard key is pressed inside the page
    $(document).on("keydown", function (event) {
    if (event.key === "ArrowUp") {
        $("#increaseButton").click();
    }

    if (event.key === "ArrowDown") {
        $("#decreaseButton").click();
    }
    });
});
