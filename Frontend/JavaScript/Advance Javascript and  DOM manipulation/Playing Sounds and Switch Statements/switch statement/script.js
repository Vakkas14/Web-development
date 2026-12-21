// Use case: show a different message based on an online order’s status.
const orderStatus = "shipped";

switch (orderStatus) {
  case "pending":
    console.log("Your order is waiting for confirmation.");
    break;

  case "processing":
    console.log("Your order is being packed.");
    break;

  case "shipped":
    console.log("Your order is on the way.");
    break;

  case "delivered":
    console.log("Your order was delivered successfully.");
    break;

  case "cancelled":
    console.log("Your order was cancelled.");
    break;

  default:
    console.log("Unknown order status.");
}
