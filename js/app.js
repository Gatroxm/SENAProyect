const PRODUCTS_URL = './products.json';

let PRODUCTS = [];
let CART = {}; // { productId: quantity }

function fmtPrice(value) {
    return '$' + value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

async function loadProducts() {
    try {
        const res = await fetch(PRODUCTS_URL);
        PRODUCTS = await res.json();
    } catch (e) {
        console.error('No se pudo cargar products.json', e);
        PRODUCTS = [];
    }
}

function loadCart() {
    try {
        CART = JSON.parse(localStorage.getItem('cart') || '{}');
    } catch (e) {
        CART = {};
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(CART));
    updateCartCount();
}

function updateCartCount() {
    const count = Object.values(CART).reduce((s, q) => s + q, 0);
    // update any element with id cart-count if present
    const el = document.getElementById('cart-count');
    if (el) el.textContent = count;
}

function getProductById(id) {
    return PRODUCTS.find(p => p.id === Number(id));
}

function addToCart(id, qty = 1) {
    const pid = String(id);
    CART[pid] = (CART[pid] || 0) + qty;
    if (CART[pid] <= 0) delete CART[pid];
    saveCart();
    renderCartIfOnCartPage();
}

function setQuantity(id, qty) {
    const pid = String(id);
    if (qty <= 0) { delete CART[pid]; }
    else CART[pid] = qty;
    saveCart();
    renderCartIfOnCartPage();
}

function seedCart(ids = []) {
    ids.forEach(id => {
        CART[String(id)] = (CART[String(id)] || 0) + 1;
    });
    saveCart();
}

function renderCartIfOnCartPage() {
    if (!document.getElementById('cart-items')) return;
    const container = document.getElementById('cart-items');
    container.innerHTML = '';

    const entries = Object.entries(CART);
    if (entries.length === 0) {
        container.innerHTML = '<p>Tu carrito está vacío.</p>';
        updateSummary(0);
        return;
    }

    let subtotal = 0;

    entries.forEach(([pid, qty]) => {
        const product = getProductById(pid);
        if (!product) return;
        const item = document.createElement('div');
        item.className = 'cart-item';
        item.innerHTML = `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                </div>
            </div>
            <div class="quantity">
                <button class="qty-decrease" data-id="${product.id}">-</button>
                <span class="qty" data-id="${product.id}">${qty}</span>
                <button class="qty-increase" data-id="${product.id}">+</button>
            </div>
            <div class="price">${fmtPrice(product.price)}</div>
        `;
        container.appendChild(item);
        subtotal += product.price * qty;
    });

    updateSummary(subtotal);

    // attach quantity handlers
    container.querySelectorAll('.qty-increase').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            addToCart(id, 1);
        });
    });

    container.querySelectorAll('.qty-decrease').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const current = CART[String(id)] || 0;
            setQuantity(id, current - 1);
        });
    });
}

function updateSummary(subtotal) {
    const shipping = subtotal > 0 ? 20000 : 0;
    const discount = subtotal >= 5000000 ? 50000 : 0;
    const total = subtotal + shipping - discount;

    const elSubtotal = document.getElementById('summary-subtotal');
    const elShipping = document.getElementById('summary-shipping');
    const elDiscount = document.getElementById('summary-discount');
    const elTotal = document.getElementById('summary-total');

    if (elSubtotal) elSubtotal.textContent = fmtPrice(subtotal);
    if (elShipping) elShipping.textContent = fmtPrice(shipping);
    if (elDiscount) elDiscount.textContent = (discount > 0 ? '-' + fmtPrice(discount) : '-$0');
    if (elTotal) elTotal.textContent = fmtPrice(total);
}

function attachAddButtons() {
    document.querySelectorAll('button[data-product-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.productId;
            addToCart(id, 1);
            // small feedback
            btn.textContent = 'Agregado';
            setTimeout(() => btn.textContent = 'Agregar al carrito', 900);
        });
    });
}

document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts();
    loadCart();
    attachAddButtons();
    renderCartIfOnCartPage();
    updateCartCount();
    // expose seed for testing
    window.seedCart = seedCart;
});

/* Expose addToCart for manual calls */
window.addToCart = addToCart;

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Acción ejecutada correctamente");

    });

});