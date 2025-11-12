// Global variables
let users = JSON.parse(localStorage.getItem('users')) || [];
let products = JSON.parse(localStorage.getItem('products')) || [];
let currentUser = null;

// DOM elements
const loginPage = document.getElementById('loginPage');
const signupPage = document.getElementById('signupPage');
const dashboard = document.getElementById('dashboard');
const messageContainer = document.getElementById('messageContainer');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    const sessionUser = sessionStorage.getItem('currentUser');
    if (sessionUser) {
        currentUser = JSON.parse(sessionUser);
        showDashboard();
    }
    
    // Event listeners
    setupEventListeners();
    
    // Load sample data if no products exist
    if (products.length === 0) {
        loadSampleData();
    }
});

function setupEventListeners() {
    // Navigation
    document.getElementById('showSignup').addEventListener('click', (e) => {
        e.preventDefault();
        showSignupPage();
    });
    
    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        showLoginPage();
    });
    
    // Forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    document.getElementById('addProductForm').addEventListener('submit', handleAddProduct);
    document.getElementById('updateProductForm').addEventListener('submit', handleUpdateProduct);
    
    // Buttons
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('showAllBtn').addEventListener('click', displayAllProducts);
    
    // Search on Enter key
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
}

// Authentication functions
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        showMessage('Login successful!', 'success');
        showDashboard();
    } else {
        showError('loginError', 'Invalid email or password');
    }
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (password !== confirmPassword) {
        showError('signupError', 'Passwords do not match');
        return;
    }
    
    if (users.some(u => u.email === email)) {
        showError('signupError', 'Email already exists');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showMessage('Account created successfully! Please login.', 'success');
    document.getElementById('signupSuccess').textContent = 'Account created successfully! Redirecting to login...';
    document.getElementById('signupSuccess').classList.remove('hidden');
    
    setTimeout(() => {
        showLoginPage();
    }, 2000);
}

function handleLogout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    showMessage('Logged out successfully!', 'success');
    showLoginPage();
}

// Product management functions
function handleAddProduct(e) {
    e.preventDefault();
    const name = document.getElementById('productName').value;
    const quantity = parseInt(document.getElementById('productQuantity').value);
    const price = parseFloat(document.getElementById('productPrice').value);
    
    // Check if product already exists
    if (products.some(p => p.name.toLowerCase() === name.toLowerCase())) {
        showMessage('Product already exists!', 'error');
        return;
    }
    
    const newProduct = {
        id: Date.now(),
        name: name,
        quantity: quantity,
        price: price
    };
    
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    
    showMessage('Product added successfully!', 'success');
    document.getElementById('addProductForm').reset();
    displayAllProducts();
}

function handleUpdateProduct(e) {
    e.preventDefault();
    const name = document.getElementById('updateProductName').value;
    const quantity = parseInt(document.getElementById('updateProductQuantity').value);
    const price = parseFloat(document.getElementById('updateProductPrice').value);
    
    const productIndex = products.findIndex(p => p.name.toLowerCase() === name.toLowerCase());
    
    if (productIndex === -1) {
        showMessage('Product not found!', 'error');
        return;
    }
    
    products[productIndex].quantity = quantity;
    products[productIndex].price = price;
    localStorage.setItem('products', JSON.stringify(products));
    
    showMessage('Product updated successfully!', 'success');
    document.getElementById('updateProductForm').reset();
    displayAllProducts();
}

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (!searchTerm) {
        displayAllProducts();
        return;
    }
    
    const matchedProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm)
    );
    
    displayProducts(matchedProducts);
    
    if (matchedProducts.length === 0) {
        showMessage('No products found matching your search.', 'info');
    }
}

function displayAllProducts() {
    displayProducts(products);
}

function displayProducts(productList) {
    const tbody = document.getElementById('productTableBody');
    const noProducts = document.getElementById('noProducts');
    
    if (productList.length === 0) {
        tbody.innerHTML = '';
        noProducts.classList.remove('hidden');
        return;
    }
    
    noProducts.classList.add('hidden');
    
    tbody.innerHTML = productList.map(product => `
        <tr class="hover:bg-gray-50 transition-colors slide-in">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${product.name}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${product.quantity}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$${product.price.toFixed(2)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <button onclick="deleteProduct(${product.id})" 
                        class="text-red-600 hover:text-red-900 transition-colors">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        </tr>
    `).join('');
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(products));
        showMessage('Product deleted successfully!', 'success');
        displayAllProducts();
    }
}

// UI functions
function showLoginPage() {
    loginPage.classList.remove('hidden');
    signupPage.classList.add('hidden');
    dashboard.classList.add('hidden');
    clearErrors();
}

function showSignupPage() {
    loginPage.classList.add('hidden');
    signupPage.classList.remove('hidden');
    dashboard.classList.add('hidden');
    clearErrors();
}

function showDashboard() {
    loginPage.classList.add('hidden');
    signupPage.classList.add('hidden');
    dashboard.classList.remove('hidden');
    
    document.getElementById('welcomeUser').textContent = `Welcome, ${currentUser.name}!`;
    displayAllProducts();
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
}

function clearErrors() {
    const errorElements = document.querySelectorAll('[id$="Error"]');
    errorElements.forEach(el => {
        el.classList.add('hidden');
        el.textContent = '';
    });
    
    const successElements = document.querySelectorAll('[id$="Success"]');
    successElements.forEach(el => {
        el.classList.add('hidden');
        el.textContent = '';
    });
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `p-4 rounded-md shadow-md mb-4 fade-in ${
        type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' :
        type === 'error' ? 'bg-red-100 text-red-800 border border-red-200' :
        'bg-blue-100 text-blue-800 border border-blue-200'
    }`;
    
    messageDiv.innerHTML = `
        <div class="flex items-center">
            <i class="fas ${
                type === 'success' ? 'fa-check-circle' :
                type === 'error' ? 'fa-exclamation-circle' :
                'fa-info-circle'
            } mr-2"></i>
            ${message}
        </div>
    `;
    
    messageContainer.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

function loadSampleData() {
    const sampleProducts = [
        { id: 1, name: 'Laptop', quantity: 25, price: 999.99 },
        { id: 2, name: 'Mouse', quantity: 100, price: 29.99 },
        { id: 3, name: 'Keyboard', quantity: 75, price: 79.99 },
        { id: 4, name: 'Monitor', quantity: 30, price: 299.99 },
        { id: 5, name: 'Headphones', quantity: 50, price: 149.99 }
    ];
    
    products = sampleProducts;
    localStorage.setItem('products', JSON.stringify(products));
}