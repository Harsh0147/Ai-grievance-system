-- Create database
CREATE DATABASE IF NOT EXISTS grievance_db;
USE grievance_db;

-- Departments table
CREATE TABLE IF NOT EXISTS departments (
    dept_id INT AUTO_INCREMENT PRIMARY KEY,
    dept_name VARCHAR(100) NOT NULL UNIQUE
);

-- Insert sample departments
INSERT INTO departments (dept_name) VALUES ('Police'), ('Health'), ('Education'), ('Transport');

-- Users table
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('USER','DEPARTMENT','ADMIN') NOT NULL
);

-- Insert users: admin, demo user, and each department
INSERT INTO users (username, password, role) VALUES
('admin', '$2a$10$pd03ZM65BtKIvBlnwT.ks.b6ZDtcA805Zww8oGG6bloX15GsFOkMq', 'ADMIN'),
('demo_user', '$2a$10$6f2QFFdltVYI1fTEdqnwD.sVftFFPeH2xCfx6igEHkz/s5IfwcRoW', 'USER'),
('police_dept', '$2a$10$6f2QFFdltVYI1fTEdqnwD.sVftFFPeH2xCfx6igEHkz/s5IfwcRoW', 'DEPARTMENT'),
('health_dept', '$2a$10$3NDZEidq/f3hPOtoasxaFOiVmlBsLq.3vTKT9u5ihrj.C0hiA0Wry', 'DEPARTMENT'),
('education_dept', '$2a$10$rOo6uTPm7.8mlYQG4jeWPu.xi0.6fOHZR1GiY7CtSw6GJC6JxFBry', 'DEPARTMENT'),
('transport_dept', '$2a$10$pd03ZM65BtKIvBlnwT.ks.b6ZDtcA805Zww8oGG6bloX15GsFOkMq', 'DEPARTMENT');

-- Complaints table
CREATE TABLE IF NOT EXISTS complaints (
    c_id INT AUTO_INCREMENT PRIMARY KEY,
    c_desc TEXT NOT NULL,
    dept VARCHAR(100) NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    priority ENUM('High','Medium','Low') DEFAULT 'Medium',
    status ENUM('Submitted','Viewed','In Progress','Resolved') DEFAULT 'Submitted'
);
