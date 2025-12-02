# BloodBride

BloodBride is a full-stack web application designed to simplify blood donor registration, donor discovery,
and hospital blood availability searches. The system bridges the gap between donors and those in need by providing a secure, efficient, and centralized platform.

## Overview

BloodBride serves as a comprehensive management system for blood donation. It features secure user authentication,
a robust donor management system, and search functionalities for both donors and hospital stocks. The application is built on a modular, scalable three-layer architecture to ensure performance and reliability.

## Key Features

### Authentication
* **User Signup and Login:** Secure account creation and access management.
* **Security:** Passwords are securely hashed using **bcryptjs** prior to database storage.
* <img width="1910" height="796" alt="image" src="https://github.com/user-attachments/assets/60381ae0-2687-43d2-8562-288c0ec04728" />


### Donor Management
* **Registration:** Users can register as donors by providing personal details (Name, Email, Contact, Blood Group).
* **Data Persistence:** Donor records are securely stored in a MySQL relational database.
* <img width="1827" height="824" alt="Screenshot 2025-12-02 234812" src="https://github.com/user-attachments/assets/d5a2cabf-b24f-48b5-a5b0-c3729b4fc3fb" />

  

### Search Functionality
* **Donor Search:** Allows users to find donors by filtering specific blood groups.
* **Result Display:** Search results are rendered in a responsive card layout for immediate readability.
* <img width="1918" height="408" alt="Screenshot 2025-12-03 000306" src="https://github.com/user-attachments/assets/1af42319-4839-42d5-beda-80f6a38db78c" />

  

### Hospital Availability
* **Stock Check:** Enables users to search for hospital blood stock availability by city.
* **Real-time Lookup:** Returns a list of hospitals with available blood groups based on the current dataset.

## System Architecture

BloodBride follows a standard **Three-Layer Architecture**:

1.  **Client Layer:** Renders the user interface and communicates with the server via the Fetch API.
2.  **Application Layer (Node.js + Express):** Manages REST APIs, business logic, authentication, and request validation.
3.  **Data Layer (MySQL):** Responsible for the persistence of user credentials and donor records.

**Data Flow:**
`Client Request → Backend Processing → Database Query → Backend Response → Client Rendering`

## Technology Stack

**Frontend**
* HTML5
* CSS3
* JavaScript (Fetch API)

**Backend**
* Node.js
* Express.js
* **Security:** bcryptjs, CORS

**Database**
* MySQL
* mysql2 (Node.js driver)

## Project Structure

```text
BloodBride/
│
├── index.html          # Dashboard (Donor registration + Search interface)
├── in.html             # Authentication (Signup & Login pages)
├── results.html        # Search results display page
│
├── server.js           # Express server entry point & API logic
├── package.json        # Project metadata & dependencies
├── package-lock.json   # Dependency version lock
│
└── assets/             # Static assets (images, styles)

**✨ Future Enhancements **
Security: Implement JWT Authentication.
Real-time: Track Hospital Blood Inventory in real-time.
Alerts: Set up Email/SMS alerts for donor matching.
Location: Integrate Google Maps for donor geolocation.
Deployment: Add Docker support and simplify Cloud deployment.
