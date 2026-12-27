# PG-Finder

# 🏠 PG Finder – Online PG & Hostel Accommodation Platform

**Find Your Perfect PG Stay – Simple • Secure • Convenient**

A full-stack accommodation platform built using Java, Spring Boot, React.js and MySQL.

---

## 📌 Table of Contents

- Overview
- Project Objectives
- Project Highlights
- Key Features
- User Roles
- PG Booking Workflow
- Technology Stack
- Backend Technologies
- Frontend Technologies
- Database
- Architecture
- Security
- Project Structure
- Installation & Setup
- API Modules
- Application Screenshots
- Future Enhancements
- Developer
- License

---

## 📖 Overview

PG Finder is a full-stack Online PG & Hostel Accommodation Platform designed to simplify the process of finding and managing paying guest accommodations.

The application allows users to browse PG accommodations, search based on location, rent, room type and facilities, view detailed property information, submit reviews, add PGs to favorites and make booking requests.

Property owners can register, manage their PG listings, upload property images and manage booking requests after receiving admin approval.

Administrators manage users, approve property owners, review PG listings and oversee bookings through a centralized dashboard.

The project demonstrates practical Java Full Stack development using Spring Boot, Spring Security, JWT authentication, REST APIs, React.js and MySQL.

## 🎯 Project Objectives

✔ Develop a complete PG accommodation management platform.

✔ Implement secure authentication and authorization.

✔ Provide separate dashboards for Users, Owners and Admins.

✔ Build RESTful APIs using Spring Boot.

✔ Implement role-based access control.

✔ Manage PG listings and property images.

✔ Implement booking and review management.

✔ Develop a responsive React frontend.

✔ Follow layered architecture and separation of concerns.

---

## ⭐ Project Highlights

- Full Stack Java Application
- Spring Boot REST API Development
- JWT Authentication
- Role-Based Access Control (RBAC)
- Three User Roles – USER, OWNER and ADMIN
- Owner Approval Workflow
- PG Listing Management
- PG Search and Filtering
- Property Image Upload and Management
- Booking Management
- Reviews and Ratings
- Favorites Management
- Admin Dashboard
- Secure Account Deletion for Users and Owners
- Responsive React UI
- MySQL Database Integration

---

## 👥 User Roles

| **Role** | **Responsibilities**                                                                           |
| -------- | ---------------------------------------------------------------------------------------------- |
| USER     | Browse PGs, search accommodations, view details, book PGs, submit reviews and manage favorites |
| OWNER    | Manage PG listings, upload images and manage booking requests                                  |
| ADMIN    | Manage users, approve owners, approve PG listings and manage bookings                          |

### 🔐 Owner Approval System

New owners must receive administrator approval before accessing owner-specific management functionality.

Owner approval statuses:

- PENDING
- APPROVED
- REJECTED

This helps maintain control over property listings on the platform.

---

## ⭐ Key Features

### 🔐 Authentication & Authorization

- User Registration
- User Login
- JWT Authentication
- Spring Security
- BCrypt Password Encryption
- Role-Based Access Control
- Protected REST APIs
- Owner Approval Authorization

### 👤 User Management

- User Registration
- Secure Login
- Role-Based Dashboard
- View PG Accommodations
- Search and Filter PGs
- View PG Details
- Book PG Accommodations
- Submit Reviews and Ratings
- Add and Remove Favorites
- View Booking History
- Delete Own Account (USER and OWNER)

### 🗑️ Account Management

- Users and PG Owners can delete their own accounts.
- Account deletion is protected through JWT authentication.
- Admin accounts are protected from self-deletion.
- Associated bookings, reviews, favorites and PG listings are deleted during account deletion.
- The user is logged out and redirected to the login page after successful account deletion.

### 🏠 PG Listing Management

- Add New PG Listings
- Update PG Details
- Delete PG Listings
- Manage PG Information
- Set Monthly Rent
- Specify Room Types
- Add Facilities
- Upload Property Images
- Delete Property Images
- Admin PG Approval

### 🔍 PG Search & Discovery

Users can search and explore PG accommodations based on:

- Location
- Monthly Rent
- Room Type
- Available Facilities

PG listings display relevant accommodation information, images and pricing.

### 📅 Booking Management

- Submit Booking Requests
- View Booking Details
- Manage Booking Requests
- Update Booking Status
- View Booking History

### ⭐ Reviews & Ratings

- Submit PG Reviews
- Provide Ratings
- View User Reviews
- Display PG Ratings

### ❤️ Favorites Management

- Add PG to Favorites
- Remove PG from Favorites
- View Favorite PG Listings

### 📊 Admin Dashboard

The Admin Dashboard provides centralized management of the platform.

**Admin Sections:**

- Dashboard Overview
- User Management
- Owner Management
- PG Listings Management
- Booking Management

**Administrative Operations:**

- View Platform Statistics
- Manage Registered Users
- Approve or Reject Owners
- Approve or Reject PG Listings
- Manage Booking Records

---

## 🏠 PG Booking Workflow

```
User Registration
       |
       ▼
User Login
       |
       ▼
Browse PG Listings
       |
       ▼
Search & Filter PGs
       |
       ▼
View PG Details
       |
       ▼
Submit Booking Request
       |
       ▼
Owner Manages Booking
       |
       ▼
Booking Status Updated

```

### Owner Workflow

```
Owner Registration
       |
       ▼
Admin Approval
       |
       ▼
Owner Dashboard
       |
       ▼
Add PG Listing
       |
       ▼
Upload PG Images
       |
       ▼
Admin PG Approval
       |
       ▼
Manage PG Listings
       |
       ▼
Manage Booking Requests

```

---

## 🛠 Technology Stack

### 💻 Backend Technologies

| **Category**         | **Technology**              |
| -------------------- | --------------------------- |
| Programming Language | Java 21                     |
| Framework            | Spring Boot                 |
| Security             | Spring Security             |
| Authentication       | JWT                         |
| Authorization        | Role-Based Access Control   |
| Database             | MySQL                       |
| ORM                  | Spring Data JPA / Hibernate |
| API Architecture     | RESTful APIs                |
| Validation           | Jakarta Bean Validation     |
| Password Encryption  | BCrypt                      |
| Build Tool           | Maven                       |

### 🌱 Spring Boot Dependencies

| **Dependency**                 | **Purpose**                         |
| ------------------------------ | ----------------------------------- |
| Spring Boot Starter Data JPA   | Database operations                 |
| Spring Boot Starter WebMVC     | REST API development                |
| Spring Boot Starter Security   | Authentication and authorization    |
| Spring Boot Starter Validation | Request validation                  |
| MySQL Connector                | MySQL database connectivity         |
| Spring Security Crypto         | BCrypt password hashing             |
| JJWT                           | JWT token generation and validation |

### 🎨 Frontend Technologies

| **Category**    | **Technology**                  |
| --------------- | ------------------------------- |
| Language        | JavaScript (ES6+)               |
| Framework       | React.js                        |
| Build Tool      | Vite                            |
| Routing         | React Router DOM                |
| HTTP Client     | Fetch API / project API service |
| Styling         | CSS3                            |
| Layout          | Flexbox and CSS Grid            |
| Package Manager | npm                             |

### 🧰 Development Tools

- Visual Studio Code
- Spring Tool Suite (STS)
- MySQL Workbench
- Postman
- Git
- GitHub
- Maven
- npm

---

## 🗄 Database

**Database:** MySQL

**Database Name:** `pgfinder_db`

The application uses MySQL to store and manage application data.

### Main Database Entities

| **Entity** | **Purpose**                    |
| ---------- | ------------------------------ |
| User       | User accounts and roles        |
| PG         | PG accommodation details       |
| Booking    | Booking information and status |
| Review     | User reviews and ratings       |
| Favorite   | User favorite PG records       |
| PG Image   | PG property image information  |

The application uses Spring Data JPA and Hibernate for database interaction.

---

## 🏗 Application Architecture

PG Finder follows a layered architecture to separate application responsibilities.

```
             +-----------------------+
             |    React Frontend     |
             +-----------+-----------+
                         |
                         ▼
             +-----------------------+
             |     REST APIs         |
             +-----------+-----------+
                         |
                         ▼
             +-----------------------+
             |  Spring Security      |
             |  JWT Authentication  |
             +-----------+-----------+
                         |
                         ▼
             +-----------------------+
             |    Controllers        |
             +-----------+-----------+
                         |
                         ▼
             +-----------------------+
             |    Service Layer      |
             +-----------+-----------+
                         |
                         ▼
             +-----------------------+
             |   Repository Layer    |
             +-----------+-----------+
                         |
                         ▼
             +-----------------------+
             |     MySQL Database    |
             +-----------------------+

```

### 🔄 Request Flow

```
User
 |
 ▼
React UI
 |
 ▼
HTTP Request
 |
 ▼
REST Controller
 |
 ▼
JWT Authentication Filter
 |
 ▼
Service Layer
 |
 ▼
Repository Layer
 |
 ▼
MySQL Database
 |
 ▼
API Response
 |
 ▼
React UI

```

---

## 🔐 Security Architecture

The application implements authentication and authorization using Spring Security and JWT.

### Authentication Process

```
Login Request
      |
      ▼
Validate Credentials
      |
      ▼
BCrypt Password Verification
      |
      ▼
Generate JWT Token
      |
      ▼
Return Authentication Response

```

### Protected API Request

```
Client Request
      |
      ▼
JWT Authentication Filter
      |
      ▼
Validate JWT Token
      |
      ▼
Set Security Context
      |
      ▼
Check User Role
      |
      ▼
Owner Approval Validation
      |
      ▼
Access Protected Resource

```

### Security Features

- JWT-Based Authentication
- BCrypt Password Hashing
- Role-Based Authorization
- Protected API Endpoints
- Owner Approval Validation
- Secure Access to Admin Operations

---

## 🧩 Design Patterns & Development Practices

| **Pattern / Practice** | **Purpose**                      |
| ---------------------- | -------------------------------- |
| MVC Architecture       | Separation of application layers |
| Layered Architecture   | Organized backend development    |
| Repository Pattern     | Database abstraction             |
| Dependency Injection   | Loose coupling                   |
| DTO Pattern            | Structured API data transfer     |
| Exception Handling     | Centralized error management     |
| REST Architecture      | Client-server communication      |

---

## 📂 Project Structure

```
PG-Finder/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/pgfinder/
│   │       │   ├── config/
│   │       │   ├── controller/
│   │       │   ├── dto/
│   │       │   ├── entity/
│   │       │   ├── exception/
│   │       │   ├── repository/
│   │       │   ├── security/
│   │       │   ├── service/
│   │       │   └── PGFinderApplication.java
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   ├── uploads/
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md

```

---

## 🚀 Getting Started

Follow these instructions to run PG Finder locally.

### 📋 Prerequisites

| **Software**  | **Version**                 |
| ------------- | --------------------------- |
| Java          | 21+                         |
| Maven         | Compatible with Spring Boot |
| Node.js       | 20+ recommended             |
| npm           | Compatible version          |
| MySQL         | 8.0+ recommended            |
| Git           | Latest                      |
| VS Code / STS | Recommended                 |

### 📥 Clone Repository

```
git clone https://github.com/roshansameer11/PG-Finder.git
```

Navigate to the project:

```
cd PG-Finder
```

### 🗄 Database Setup

1. Start MySQL.
2. Create the database:

```
CREATE DATABASE pgfinder_db;
```

3. Configure database credentials in the backend `application.properties` file.
4. Configure the JWT secret and other required application properties.
5. Ensure the backend can connect to MySQL.

Do not commit actual database passwords or JWT secrets to GitHub.

### ⚙ Backend Setup

Navigate to the backend:

```
cd backend
```

Build the project:

```
mvn clean install
```

Run the Spring Boot application:

```
mvn spring-boot:run
```

Backend URL:

```
http://localhost:8080

```

### ⚛ Frontend Setup

Open another terminal and navigate to the frontend:

```
cd PG-Finder/frontend
```

Install dependencies:

```
npm install
```

Run the React application:

```
npm run dev
```

Frontend URL:

```
http://localhost:5173

```

The actual Vite port may differ if the default port is already in use.

---

## 📡 API Modules

The backend exposes RESTful APIs for the following modules:

| **Module**       | **Operations**                               |
| ---------------- | -------------------------------------------- |
| Authentication   | Registration and Login                       |
| User Management  | User information, role management and account deletion |
| Owner Management | Owner approval and management                |
| PG Management    | Add, update, delete and retrieve PG listings |
| PG Search        | Search and filter accommodations             |
| PG Images        | Upload and delete property images            |
| Booking          | Create and manage booking requests           |
| Reviews          | Submit and retrieve reviews                  |
| Favorites        | Add, remove and retrieve favorites           |
| Admin            | Platform and listing management              |

---

## 📸 Application Screenshots

Add your actual application screenshots in this section.

Recommended screenshots:

1. Home Page
2. Login Page
3. Registration Page
4. Browse PGs Page
5. PG Details Page
6. User Dashboard
7. Owner Dashboard
8. Add PG Page
9. Admin Dashboard
10. Booking Management

Example:

```
![Home Page](screenshots/home.png)

![Browse PGs](screenshots/browse-pgs.png)

![Admin Dashboard](screenshots/admin-dashboard.png)
```

---

## 📈 Future Enhancements

The following improvements can be considered in future versions:

- Online Payment Integration
- Google Maps Integration
- Email Notifications
- Advanced PG Search and Filters
- Pagination and Sorting
- Forgot and Reset Password
- Cloud Image Storage
- Deployment to Cloud Platforms
- Automated Backend and Frontend Testing

---

## 👨‍💻 Developer

**Shaik Roshan Sameer**

🎓 B.Tech – Computer Science and Engineering (2025)

💻 Java Full Stack Developer

### Technical Skills

**Backend**

- Java
- Spring Boot
- Spring Security
- REST APIs
- JWT
- Hibernate / JPA

**Frontend**

- React.js
- JavaScript
- HTML5
- CSS3

**Database**

- MySQL
- SQL

**Tools**

- Git
- GitHub
- Maven
- Postman
- VS Code
- MySQL Workbench

### GitHub

[https://github.com/roshansameer11](https://github.com/roshansameer11)

### Project Repository

[PG Finder – GitHub Repository](https://github.com/roshansameer11/PG-Finder)

---

## 📜 License

This project is developed for educational and portfolio purposes.

---

## 🌟 Show Your Support

If you find this project useful:

- ⭐ Star the repository
- 🍴 Fork the repository
- 🐞 Report issues
- 💡 Suggest improvements
