<?php
/**
 * Product Management Functions
 * 
 * This file contains all product-related functions
 * for CRUD operations on the products table.
 */

require_once 'config.php';

/**
 * Get all products
 * 
 * @return array Array of all products
 */
function getAllProducts() {
    try {
        $pdo = getDBConnection();
        $stmt = $pdo->query("SELECT * FROM products ORDER BY name ASC");
        return $stmt->fetchAll();
    } catch (PDOException $e) {
        return [];
    }
}

/**
 * Search products by name
 * 
 * @param string $searchTerm Search term
 * @return array Array of matching products
 */
function searchProducts($searchTerm) {
    try {
        $pdo = getDBConnection();
        $stmt = $pdo->prepare("SELECT * FROM products WHERE name LIKE ? ORDER BY name ASC");
        $stmt->execute(['%' . $searchTerm . '%']);
        return $stmt->fetchAll();
    } catch (PDOException $e) {
        return [];
    }
}

/**
 * Add new product
 * 
 * @param string $name Product name
 * @param int $quantity Product quantity
 * @param float $price Product price
 * @return array Result array with success status and message
 */
function addProduct($name, $quantity, $price) {
    try {
        $pdo = getDBConnection();
        
        // Check if product already exists
        $stmt = $pdo->prepare("SELECT id FROM products WHERE name = ?");
        $stmt->execute([$name]);
        
        if ($stmt->fetch()) {
            return [
                'success' => false,
                'message' => 'Product already exists'
            ];
        }
        
        // Insert new product
        $stmt = $pdo->prepare("INSERT INTO products (name, quantity, price) VALUES (?, ?, ?)");
        $stmt->execute([$name, $quantity, $price]);
        
        return [
            'success' => true,
            'message' => 'Product added successfully'
        ];
    } catch (PDOException $e) {
        return [
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ];
    }
}

/**
 * Update product
 * 
 * @param string $name Product name
 * @param int $quantity New quantity
 * @param float $price New price
 * @return array Result array with success status and message
 */
function updateProduct($name, $quantity, $price) {
    try {
        $pdo = getDBConnection();
        
        // Check if product exists
        $stmt = $pdo->prepare("SELECT id FROM products WHERE name = ?");
        $stmt->execute([$name]);
        
        if (!$stmt->fetch()) {
            return [
                'success' => false,
                'message' => 'Product not found'
            ];
        }
        
        // Update product
        $stmt = $pdo->prepare("UPDATE products SET quantity = ?, price = ? WHERE name = ?");
        $stmt->execute([$quantity, $price, $name]);
        
        return [
            'success' => true,
            'message' => 'Product updated successfully'
        ];
    } catch (PDOException $e) {
        return [
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ];
    }
}

/**
 * Delete product
 * 
 * @param int $productId Product ID
 * @return array Result array with success status and message
 */
function deleteProduct($productId) {
    try {
        $pdo = getDBConnection();
        
        $stmt = $pdo->prepare("DELETE FROM products WHERE id = ?");
        $stmt->execute([$productId]);
        
        if ($stmt->rowCount() > 0) {
            return [
                'success' => true,
                'message' => 'Product deleted successfully'
            ];
        } else {
            return [
                'success' => false,
                'message' => 'Product not found'
            ];
        }
    } catch (PDOException $e) {
        return [
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ];
    }
}

// Handle AJAX requests
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    requireLogin(); // Ensure user is logged in
    
    $action = $_POST['action'] ?? '';
    
    switch ($action) {
        case 'add_product':
            $name = sanitizeInput($_POST['name']);
            $quantity = intval($_POST['quantity']);
            $price = floatval($_POST['price']);
            
            $result = addProduct($name, $quantity, $price);
            break;
            
        case 'update_product':
            $name = sanitizeInput($_POST['name']);
            $quantity = intval($_POST['quantity']);
            $price = floatval($_POST['price']);
            
            $result = updateProduct($name, $quantity, $price);
            break;
            
        case 'delete_product':
            $productId = intval($_POST['product_id']);
            $result = deleteProduct($productId);
            break;
            
        case 'search_products':
            $searchTerm = sanitizeInput($_POST['search_term']);
            $products = searchProducts($searchTerm);
            $result = [
                'success' => true,
                'products' => $products
            ];
            break;
            
        case 'get_all_products':
            $products = getAllProducts();
            $result = [
                'success' => true,
                'products' => $products
            ];
            break;
            
        default:
            $result = [
                'success' => false,
                'message' => 'Invalid action'
            ];
    }
    
    header('Content-Type: application/json');
    echo json_encode($result);
    exit();
}
?>