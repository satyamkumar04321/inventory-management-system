# Inventory Management System

A complete inventory management system with user authentication and product management features.

## Features

### Authentication
- User registration with name, email, and password
- Secure login with email and password
- Session-based authentication
- Secure logout functionality

### Product Management
- Add new products with name, quantity, and price
- Search products by name
- Update existing products (quantity and price)
- View all products in a clean table format
- Delete products with confirmation

### Design Features
- Responsive design for mobile and desktop
- Modern UI with Tailwind CSS
- Smooth animations and transitions
- Professional color scheme
- Clean typography and layout

## Tech Stack

### Frontend
- HTML5
- Tailwind CSS
- JavaScript (ES6+)
- Font Awesome icons

### Backend (PHP Version)
- PHP 7.4+
- MySQL 5.7+
- PDO for database operations
- Session management
- Prepared statements for security

## Installation

### Frontend Demo (Current Version)
The current version uses localStorage for demonstration purposes. Simply open `index.html` in a web browser.

### PHP Backend Setup

1. **Database Setup**
   ```sql
   -- Run the SQL commands in php/database.sql
   mysql -u your_username -p < php/database.sql
   ```

2. **Configuration**
   - Edit `php/config.php` with your database credentials
   - Update DB_HOST, DB_NAME, DB_USER, and DB_PASS

3. **File Structure**
   ```
   project/
   ├── index.html
   ├── script.js (demo version)
   ├── php/
   │   ├── config.php
   │   ├── auth.php
   │   ├── products.php
   │   ├── database.sql
   │   └── ajax_handler.js
   └── README.md
   ```

4. **Integration**
   - Replace the current `script.js` with the functions from `php/ajax_handler.js`
   - Ensure your web server supports PHP
   - Configure your web server to serve the files

## Usage

### Demo Version
1. Open `index.html` in a web browser
2. Sign up with a new account or use the demo data
3. Login with your credentials
4. Use the dashboard to manage products

### Production Version
1. Set up a web server with PHP and MySQL
2. Upload all files to your web server
3. Configure the database connection in `php/config.php`
4. Run the SQL script to create the database tables
5. Access the application through your web browser

## Security Features

- Password hashing with PHP's password_hash()
- Prepared statements to prevent SQL injection
- Input sanitization
- Session-based authentication
- CSRF protection ready (can be extended)

## Database Schema

### Users Table
- `id` (INT, Primary Key, Auto Increment)
- `name` (VARCHAR(100))
- `email` (VARCHAR(100), Unique)
- `password` (VARCHAR(255), Hashed)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Products Table
- `id` (INT, Primary Key, Auto Increment)
- `name` (VARCHAR(200), Unique)
- `quantity` (INT)
- `price` (DECIMAL(10,2))
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Sample Data

The system includes sample products for demonstration:
- Laptop - 25 units - $999.99
- Mouse - 100 units - $29.99
- Keyboard - 75 units - $79.99
- Monitor - 30 units - $299.99
- Headphones - 50 units - $149.99

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is open source and available under the MIT License.