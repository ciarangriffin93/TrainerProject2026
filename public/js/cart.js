
// Get the cart from localStorage
let cart = JSON.parse(localStorage.getItem('stepUpCart')) || [];


// Save the cart to localStorage
function saveCart() {
    localStorage.setItem('stepUpCart', JSON.stringify(cart));
}


// Update the cart number in the navigation
function updateCartCount() {
    const cartCount = document.querySelectorAll('[data-cart-count]');

    let totalItems = 0;

    cart.forEach(function(item) {
        totalItems += item.quantity;
    });

    cartCount.forEach(function(element) {
        element.textContent = totalItems;
    });
}


// Add a product to the cart
function addToCart(productId) {

    const existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }

    saveCart();
    updateCartCount();

    alert('Product added to your cart!');
}


// Find all Add to Cart buttons
const addToCartButtons = document.querySelectorAll('.add-to-cart');

// Add a click event to each button
addToCartButtons.forEach(function(button) {

    button.addEventListener('click', function() {

        const productId = this.dataset.productId;

        addToCart(productId);

    });

});

// Update cart number when the page loads
updateCartCount();


// Display products in the shopping cart
async function displayCart() {

    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    // Only run this function on the cart page
    if (!cartItems || !cartTotal) {
        return;
    }

    // Get all products from the server
    const response = await fetch('/api/products');
    const products = await response.json();

    cartItems.innerHTML = '';

    let total = 0;

    // Check if the cart is empty
    if (cart.length === 0) {
        cartItems.textContent = 'Your shopping cart is empty.';
        cartTotal.textContent = '€0.00';
        return;
    }

    // Display each product in the cart
    cart.forEach(function(item) {

        const product = products.find(function(p) {
            return p.id === item.id;
        });

        if (!product) {
            return;
        }

        const subtotal = product.price * item.quantity;

        total += subtotal;

        const productElement = document.createElement('div');

        productElement.className = 'cart-item';

        productElement.innerHTML = `
            <h2>${product.name}</h2>

            <p>Brand: ${product.brand}</p>

            <p>Price: €${product.price.toFixed(2)}</p>

            <p>Quantity: ${item.quantity}</p>

            <p>Subtotal: €${subtotal.toFixed(2)}</p>

            <button type="button" data-action="increase" data-id="${item.id}">
                +
            </button>

            <button type="button" data-action="decrease" data-id="${item.id}">
                -
            </button>

            <button type="button" data-action="remove" data-id="${item.id}">
                Remove
            </button>
        `;

        cartItems.appendChild(productElement);

    });

    cartTotal.textContent = '€' + total.toFixed(2);

}

// Handle cart buttons
document.addEventListener('click', function(event) {

    const button = event.target.closest('[data-action]');

    if (!button) {
        return;
    }

    const productId = button.dataset.id;

    const action = button.dataset.action;

    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (!item) {
        return;
    }

    if (action === 'increase') {
        item.quantity++;
    }

    if (action === 'decrease') {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(function(product) {
                return product.id !== productId;
            });
        }
    }

    if (action === 'remove') {
        cart = cart.filter(function(product) {
            return product.id !== productId;
        });
    }

    saveCart();
    updateCartCount();
    displayCart();

});

// Display cart when the page loads
displayCart();
