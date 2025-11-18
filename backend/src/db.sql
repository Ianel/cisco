CREATE DATABASE IF NOT EXISTS cisco 
    CHARACTER SET utf8mb4 
    COLLATE utf8mb4_unicode_ci;

USE cisco;

-- USERS
CREATE TABLE IF NOT EXISTS Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL, -- enough for bcrypt hash
    fullname VARCHAR(100)
);

-- SERVICES (created first to avoid circular FK issues)
CREATE TABLE IF NOT EXISTS Services (
    service_id INT AUTO_INCREMENT PRIMARY KEY,
    label VARCHAR(50) NOT NULL,
    responsible_id INT NULL
);

-- EMPLOYEES
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT AUTO_INCREMENT PRIMARY KEY,
    service_id INT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(100),
    address VARCHAR(255) NOT NULL,
    hiring_date DATE NOT NULL,
    phone_number VARCHAR(30) NOT NULL,
    email VARCHAR(100) UNIQUE,
    salary INT NOT NULL,
    photo_url VARCHAR(255),
    job_title VARCHAR(50) NOT NULL,
    cin_number VARCHAR(20) NOT NULL UNIQUE,
    FOREIGN KEY (service_id) REFERENCES Services (service_id)
        ON DELETE SET NULL
);

-- Now add FK for responsible_id (since Employees now exists)
ALTER TABLE Services
ADD CONSTRAINT fk_services_responsible
    FOREIGN KEY (responsible_id)
    REFERENCES Employees (employee_id)
    ON DELETE SET NULL;

-- TIMEOFF TYPES
CREATE TABLE IF NOT EXISTS Timeoff_types (
    timeoff_type_id INT AUTO_INCREMENT PRIMARY KEY,
    label VARCHAR(50) NOT NULL
);

-- TIMEOFFS
CREATE TABLE IF NOT EXISTS Timeoffs (
    timeoff_id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    timeoff_type_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    duration INT,
    status VARCHAR(50),
    FOREIGN KEY (employee_id)
        REFERENCES Employees (employee_id)
        ON DELETE CASCADE,
    FOREIGN KEY (timeoff_type_id)
        REFERENCES Timeoff_types (timeoff_type_id)
        ON DELETE CASCADE
);

-- VIEWS
CREATE OR REPLACE VIEW EmployeeView (employee_id, fullname, fullname_reverse) 
AS SELECT employee_id, CONCAT(first_name, ' ', last_name), CONCAT(last_name, ' ', first_name) 
FROM Employees;
