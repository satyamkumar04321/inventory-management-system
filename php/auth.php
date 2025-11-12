<?php
/**
 * Authentication Functions
 * 
 * This file contains all authentication-related functions
 * for user login, signup, and session management.
 */

require_once 'config.php';

/**
 * User Login Function
 * 
 * @param string $email User email
 * @param string $password User password
 * @return array Result array with success status and message
 */
function loginUser($email, $password) {
    try {
        $pdo = getDBConnection();
        
        // Prepare and execute query
        $stmt = $pdo->prepare("SELECT id, name, email, password FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();
        
        if ($user && password_verify($password, $user['password'])) {
            // Set session variables
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_name'] = $user['name'];
            $_SESSION['user_email'] = $user['email'];
            
            return [
                'success' => true,
                'message' => 'Login successful',
                'user' => [
                    'id' => $user['id'],
                    'name' => $user['name'],
                    'email' => $user['email']
                ]
            ];
        } else {
            return [
                'success' => false,
                'message' => 'Invalid email or password'
            ];
        }
    } catch (PDOException $e) {
        return [
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ];
    }
}

/**
 * User Signup Function
 * 
 * @param string $name User name
 * @param string $email User email
 * @param string $password User password
 * @return array Result array with success status and message
 */
function signupUser($name, $email, $password) {
    try {
        $pdo = getDBConnection();
        
        // Check if user already exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        
        if ($stmt->fetch()) {
            return [
                'success' => false,
                'message' => 'Email already exists'
            ];
        }
        
        // Hash password
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        
        // Insert new user
        $stmt = $pdo->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
        $stmt->execute([$name, $email, $hashedPassword]);
        
        return [
            'success' => true,
            'message' => 'Account created successfully'
        ];
    } catch (PDOException $e) {
        return [
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ];
    }
}

/**
 * User Logout Function
 */
function logoutUser() {
    session_destroy();
    return [
        'success' => true,
        'message' => 'Logged out successfully'
    ];
}

/**
 * Handle Login Form Submission
 */
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'login') {
    $email = sanitizeInput($_POST['email']);
    $password = $_POST['password'];
    
    $result = loginUser($email, $password);
    
    header('Content-Type: application/json');
    echo json_encode($result);
    exit();
}

/**
 * Handle Signup Form Submission
 */
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'signup') {
    $name = sanitizeInput($_POST['name']);
    $email = sanitizeInput($_POST['email']);
    $password = $_POST['password'];
    $confirmPassword = $_POST['confirmPassword'];
    
    // Validate passwords match
    if ($password !== $confirmPassword) {
        $result = [
            'success' => false,
            'message' => 'Passwords do not match'
        ];
    } else {
        $result = signupUser($name, $email, $password);
    }
    
    header('Content-Type: application/json');
    echo json_encode($result);
    exit();
}

/**
 * Handle Logout
 */
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'logout') {
    $result = logoutUser();
    
    header('Content-Type: application/json');
    echo json_encode($result);
    exit();
}
?>