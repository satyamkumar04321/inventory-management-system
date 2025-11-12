/**
 * AJAX Handler for PHP Backend
 * 
 * This file contains JavaScript functions to handle AJAX requests
 * to the PHP backend for authentication and product management.
 */

// Replace the existing JavaScript functions with these PHP-integrated versions

// Authentication functions
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    fetch('php/auth.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `action=login&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            currentUser = data.user;
            showMessage('Login successful!', 'success');
            showDashboard();
        } else {
            showError('loginError', data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('loginError', 'An error occurred. Please try again.');
    });
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    fetch('php/auth.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `action=signup&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}&confirmPassword=${encodeURIComponent(confirmPassword)}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showMessage('Account created successfully! Please login.', 'success');
            document.getElementById('signupSuccess').textContent = 'Account created successfully! Redirecting to login...';
            document.getElementById('signupSuccess').classList.remove('hidden');
            
            setTimeout(() => {
                showLoginPage();
            }, 2000);
        } else {
            showError('signupError', data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('signupError', 'An error occurred. Please try again.');
    });
}

function handleLogout() {
    fetch('php/auth.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: 'action=logout'
    })
    .then(response => response.json())
    .then(data => {
        currentUser = null;
        showMessage('Logged out successfully!', 'success');
        showLoginPage();
    })
    .catch(error => {
        console.error('Error:', error);
        showMessage('Logged out successfully!', 'success');
        showLoginPage();
    });
}

// Product management functions
function handleAddProduct(e) {
    e.preventDefault();
    const name = document.getElementById('productName').value;
    const quantity = document.getElementById('productQuantity').value;
    const price = document.getElementById('productPrice').value;
    
    fetch('php/products.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `action=add_product&name=${encodeURIComponent(name)}&quantity=${quantity}&price=${price}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showMessage('Product added successfully!', 'success');
            document.getElementById('addProductForm').reset();
            displayAllProducts();
        } else {
            showMessage(data.message, 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showMessage('An error occurred. Please try again.', 'error');
    });
}

function handleUpdateProduct(e) {
    e.preventDefault();
    const name = document.getElementById('updateProductName').value;
    const quantity = document.getElementById('updateProductQuantity').value;
    const price = document.getElementById('updateProductPrice').value;
    
    fetch('php/products.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `action=update_product&name=${encodeURIComponent(name)}&quantity=${quantity}&price=${price}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showMessage('Product updated successfully!', 'success');
            document.getElementById('updateProductForm').reset();
            displayAllProducts();
        } else {
            showMessage(data.message, 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showMessage('An error occurred. Please try again.', 'error');
    });
}

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value;
    
    fetch('php/products.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `action=search_products&search_term=${encodeURIComponent(searchTerm)}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            displayProducts(data.products);
            if (data.products.length === 0) {
                showMessage('No products found matching your search.', 'info');
            }
        } else {
            showMessage('An error occurred during search.', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showMessage('An error occurred during search.', 'error');
    });
}

function displayAllProducts() {
    fetch('php/products.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: 'action=get_all_products'
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            displayProducts(data.products);
        } else {
            showMessage('An error occurred while loading products.', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showMessage('An error occurred while loading products.', 'error');
    });
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        fetch('php/products.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `action=delete_product&product_id=${productId}`
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showMessage('Product deleted successfully!', 'success');
                displayAllProducts();
            } else {
                showMessage(data.message, 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showMessage('An error occurred while deleting the product.', 'error');
        });
    }
}