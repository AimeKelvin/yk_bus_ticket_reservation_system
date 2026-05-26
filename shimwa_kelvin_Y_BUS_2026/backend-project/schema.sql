CREATE DATABASE IF NOT EXISTS yk_buses_booking;
USE yk_buses_booking;

DROP TABLE IF EXISTS yk_bookings;
DROP TABLE IF EXISTS yk_schedules;
DROP TABLE IF EXISTS yk_buses;
DROP TABLE IF EXISTS yk_users;

CREATE TABLE yk_users (
  userid INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  userrole ENUM('manager','customer') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE yk_buses (
  busid INT AUTO_INCREMENT PRIMARY KEY,
  platenumber VARCHAR(30) NOT NULL UNIQUE,
  totalseats INT NOT NULL CHECK (totalseats > 0),
  bustype VARCHAR(80) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE yk_schedules (
  scheduleid INT AUTO_INCREMENT PRIMARY KEY,
  busid INT NOT NULL,
  routename VARCHAR(150) NOT NULL,
  departurepoint VARCHAR(120) NOT NULL,
  destination VARCHAR(120) NOT NULL,
  departuretime DATETIME NOT NULL,
  estimatedarrivaltime DATETIME NOT NULL,
  ticketprice DECIMAL(10,2) NOT NULL CHECK (ticketprice >= 0),
  schedulestatus ENUM('active','cancelled','completed') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_schedule_bus FOREIGN KEY (busid) REFERENCES yk_buses(busid) ON DELETE CASCADE
);

CREATE TABLE yk_bookings (
  bookingid INT AUTO_INCREMENT PRIMARY KEY,
  scheduleid INT NOT NULL,
  userid INT NOT NULL,
  passengername VARCHAR(120) NOT NULL,
  passengergender ENUM('male','female','other') NOT NULL,
  passengerphone VARCHAR(30) NOT NULL,
  seatnumber INT NOT NULL,
  paymentstatus ENUM('pending','paid') NOT NULL DEFAULT 'pending',
  bookingdate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_booking_schedule FOREIGN KEY (scheduleid) REFERENCES yk_schedules(scheduleid) ON DELETE CASCADE,
  CONSTRAINT fk_booking_user FOREIGN KEY (userid) REFERENCES yk_users(userid) ON DELETE CASCADE,
  CONSTRAINT uq_schedule_seat UNIQUE (scheduleid, seatnumber)
);

INSERT INTO yk_users (username, password, userrole) VALUES
('manager', '$2a$10$26/J4rQuCuqy5DOj3tBiROXfehKl6NQW1EJRoo62xCrmYxsEnqeAW', 'manager'),
('customer', '$2a$10$26/J4rQuCuqy5DOj3tBiROXfehKl6NQW1EJRoo62xCrmYxsEnqeAW', 'customer');
-- Default password for both accounts: password123

INSERT INTO yk_buses (platenumber, totalseats, bustype) VALUES
('RAB 123Y', 32, 'Executive Coach'),
('RAC 456K', 28, 'Standard Coach'),
('RAD 771B', 40, 'Luxury Coach');

INSERT INTO yk_schedules (busid, routename, departurepoint, destination, departuretime, estimatedarrivaltime, ticketprice, schedulestatus) VALUES
(1, 'Kigali - Musanze', 'Nyabugogo', 'Musanze Terminal', DATE_ADD(NOW(), INTERVAL 1 DAY), DATE_ADD(NOW(), INTERVAL 1 DAY + INTERVAL 2 HOUR), 4500, 'active'),
(2, 'Kigali - Huye', 'Nyabugogo', 'Huye Terminal', DATE_ADD(NOW(), INTERVAL 2 DAY), DATE_ADD(NOW(), INTERVAL 2 DAY + INTERVAL 3 HOUR), 5500, 'active'),
(3, 'Kigali - Rubavu', 'Nyabugogo', 'Rubavu Terminal', DATE_ADD(NOW(), INTERVAL 3 DAY), DATE_ADD(NOW(), INTERVAL 3 DAY + INTERVAL 4 HOUR), 7000, 'active');
