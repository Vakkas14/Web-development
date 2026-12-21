$(document).ready(function () {

const catalog = [
{ id: 1, name: "Aria Wireless Headphones", desc: "Over-ear, 30-hr battery, adaptive noise cancelling.", price: 2499, icon: "🎧" },
{ id: 2, name: "Pebble True Wireless Earbuds", desc: "Compact fit, punchy bass, IPX4 sweat resistant.", price: 1799, icon: "🎵" },
{ id: 3, name: "Drift Portable Speaker", desc: "360° sound, 12-hr playback, drop resistant shell.", price: 3299, icon: "🔊" },
{ id: 4, name: "Loop Smartwatch", desc: "Heart rate, sleep tracking, 7-day battery.", price: 4599, icon: "⌚" }
];

let cart = {};        // { productId: qty }
let selectedPayment = "COD";
const DELIVERY_FEE = 79;
const FREE_DELIVERY_THRESHOLD = 3000;

/* ---------- Render catalog ---------- */
function renderCatalog() {
const $grid = $("#productGrid").empty();
catalog.forEach(p => {
    const card = $(`
    <div class="product-card" data-id="${p.id}">
        <div class="product-image">${p.icon}</div>
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="price-row">
        <span class="price mono">₹${p.price.toLocaleString('en-IN')}</span>
        <span class="stock">In stock</span>
        </div>
        <div class="qty-row">
        <button class="qty-btn dec">−</button>
        <span class="qty-val">1</span>
        <button class="qty-btn inc">+</button>
        </div>
        <button class="primary add-btn">Add to Cart</button>
    </div>
    `);
    $grid.append(card);
});
}

$("#productGrid").on("click", ".qty-btn", function () {
const $card = $(this).closest(".product-card");
const $val = $card.find(".qty-val");
let val = parseInt($val.text());
if ($(this).hasClass("inc")) val = Math.min(val + 1, 10);
else val = Math.max(val - 1, 1);
$val.text(val);
});

$("#productGrid").on("click", ".add-btn", function () {
const $card = $(this).closest(".product-card");
const id = Number($card.data("id"));
const qty = parseInt($card.find(".qty-val").text());

cart[id] = (cart[id] || 0) + qty;

const product = catalog.find(p => p.id === id);
showNotification(`✓ Added ${qty} × ${product.name}`);
bounceCart();
updateCartCount();

$(this).text("Added ✓").prop("disabled", true);
setTimeout(() => { $(this).text("Add to Cart").prop("disabled", false); }, 700);
});

function bounceCart() {
$("#cartCount").addClass("cartBounce");
setTimeout(() => $("#cartCount").removeClass("cartBounce"), 350);
}

function updateCartCount() {
const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
$("#cartCount").text(totalItems);
}

/* ---------- Cart math ---------- */
function cartLines() {
return Object.entries(cart)
    .filter(([id, qty]) => qty > 0)
    .map(([id, qty]) => {
    const product = catalog.find(p => p.id === Number(id));
    return { ...product, qty, lineTotal: product.price * qty };
    });
}

function subtotal() {
return cartLines().reduce((sum, l) => sum + l.lineTotal, 0);
}

function deliveryFee() {
const sub = subtotal();
return sub === 0 ? 0 : (sub >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE);
}

function grandTotal() { return subtotal() + deliveryFee(); }

/* ---------- Render cart page ---------- */
function renderCart() {
const lines = cartLines();
const $items = $("#cartItems").empty();

if (lines.length === 0) {
    $("#emptyCartMessage").show();
    $("#summaryBox").hide();
} else {
    $("#emptyCartMessage").hide();
    $("#summaryBox").show();

    lines.forEach(l => {
    const $row = $(`
        <div class="cart-item" data-id="${l.id}">
        <div class="item-left">
            <div class="item-icon">${l.icon}</div>
            <div>
            <div class="item-name">${l.name}</div>
            <div class="item-unit">₹${l.price.toLocaleString('en-IN')} × 
                <span class="qty-btn-inline dec" style="cursor:pointer;">−</span>
                <span class="cart-qty-val">${l.qty}</span>
                <span class="qty-btn-inline inc" style="cursor:pointer;">+</span>
            </div>
            </div>
        </div>
        <div class="item-right">
            <div class="item-total mono">₹${l.lineTotal.toLocaleString('en-IN')}</div>
            <button class="remove-btn">Remove</button>
        </div>
        </div>
    `).hide();
    $items.append($row);
    $row.slideDown(280);
    });
}

$("#sumSubtotal").text("₹" + subtotal().toLocaleString('en-IN'));
$("#sumDelivery").text(deliveryFee() === 0 ? "Free" : "₹" + deliveryFee());
$("#sumTotal").text("₹" + grandTotal().toLocaleString('en-IN'));
$("#sumTotal2").text("₹" + grandTotal().toLocaleString('en-IN'));

updateCartCount();
}

$("#cartItems").on("click", ".inc, .dec", function () {
const id = Number($(this).closest(".cart-item").data("id"));
if ($(this).hasClass("inc")) cart[id] = Math.min(cart[id] + 1, 10);
else cart[id] = Math.max(cart[id] - 1, 1);
renderCart();
});

$("#cartItems").on("click", ".remove-btn", function () {
const $row = $(this).closest(".cart-item");
const id = Number($row.data("id"));
$row.slideUp(250, function () {
    delete cart[id];
    renderCart();
});
showNotification("Item removed from cart.");
});

/* ---------- Checkout mini summary ---------- */
function renderCheckoutMini() {
const lines = cartLines();
const $mini = $("#checkoutItemsMini").empty();
lines.forEach(l => {
    $mini.append(`
    <div class="summary-row"><span>${l.name} × ${l.qty}</span><span class="mono">₹${l.lineTotal.toLocaleString('en-IN')}</span></div>
    `);
});
$mini.append(`<div class="summary-row"><span>Delivery</span><span class="mono">${deliveryFee() === 0 ? 'Free' : '₹' + deliveryFee()}</span></div>`);
}

/* ---------- Page navigation ---------- */
function showPage(id) {
$(".page.active").fadeOut(180, function () {
    $(this).removeClass("active");
    $("#" + id).addClass("active").hide().fadeIn(220);
    window.scrollTo({ top: 0, behavior: "smooth" });
});
}

$("#viewCartButton").on("click", function () {
renderCart();
showPage("cartPage");
});

$("#toDeliveryButton").on("click", function () {
if (subtotal() === 0) { showNotification("Your cart is empty."); return; }
renderCheckoutMini();
showPage("deliveryPage");
});

$(".pay-opt").on("click", function () {
$(".pay-opt").removeClass("selected");
$(this).addClass("selected");
selectedPayment = $(this).data("method");
});

/* ---------- Place order + validation ---------- */
$("#placeOrderButton").on("click", function () {
const name = $("#fullName").val().trim();
const address = $("#address").val().trim();
const city = $("#city").val().trim();
const pincode = $("#pincode").val().trim();
const phone = $("#phone").val().trim();

if (!name || !address || !city || !pincode || !phone) {
    showNotification("Please fill in all delivery details.");
    $(".field input").each(function () {
    if (!$(this).val().trim()) {
        $(this).css("border-color", "#E63946");
        setTimeout(() => $(this).css("border-color", ""), 1200);
    }
    });
    return;
}

$(this).prop("disabled", true).text("Placing order…");

setTimeout(() => {
    $(this).prop("disabled", false).text("Place Order");
    startTracking();
}, 900);
});

/* ---------- Order tracking animation ---------- */
function startTracking() {
const orderId = "FW-" + Math.floor(1000 + Math.random() * 9000);
$("#orderIdLabel").text("Order #" + orderId);

$(".stage").removeClass("done active");
$("#trackFill").css("width", "0%");
$("#trackMover").css("left", "0%").text("📦");
$("#successBanner").removeClass("show");

showPage("trackPage");

const stagePositions = [0, 33.3, 66.6, 100];
const stageIcons = ["📦", "🏷️", "🚚", "✓"];
let step = 0;

function advance() {
    if (step > 0) $(`.stage[data-stage="${step - 1}"]`).removeClass("active").addClass("done");
    if (step < stagePositions.length) {
    $(`.stage[data-stage="${step}"]`).addClass("active");
    $("#trackFill").css("width", stagePositions[step] + "%");
    $("#trackMover").css("left", stagePositions[step] + "%").text(stageIcons[step]);
    }
    step++;
    if (step <= stagePositions.length) {
    setTimeout(advance, 1100);
    } else {
    $(`.stage[data-stage="3"]`).removeClass("active").addClass("done");
    $("#successBanner").addClass("show");
    launchConfetti();
    cart = {};
    updateCartCount();
    }
}
setTimeout(advance, 500);
}

function launchConfetti() {
const colors = ["#217A75", "#E8593F", "#16213E", "#F2C14E"];
for (let i = 0; i < 40; i++) {
    const $c = $('<div class="confetti-piece"></div>');
    const size = 6 + Math.random() * 6;
    $c.css({
    left: Math.random() * 100 + "vw",
    width: size + "px",
    height: size * 0.6 + "px",
    background: colors[Math.floor(Math.random() * colors.length)],
    animationDuration: (2.2 + Math.random() * 1.6) + "s"
    });
    $("body").append($c);
    setTimeout(() => $c.remove(), 4000);
}
}

$("#backToShopButton").on("click", function () {
showPage("shopPage");
});

/* ---------- Toast ---------- */
function showNotification(message) {
$("#notification")
    .text(message)
    .stop(true, true)
    .fadeIn(200)
    .delay(1800)
    .fadeOut(300);
}

renderCatalog();
updateCartCount();
});

