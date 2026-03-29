# 🚀 Full-Stack Task Management System

A secure, scalable REST API built with the MERN stack (MongoDB, Express, React, Node.js). This project features JWT-based authentication, Role-Based Access Control (RBAC), and a functional React dashboard.

## 🛠️ Tech Stack
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose ODM)
* **Frontend:** React.js (Vite)
* **Security:** JSON Web Tokens (JWT), Bcrypt.js (Password Hashing)

## ✨ Core Features
* **Authentication:** Complete Register & Login flow.
* **Security:** Passwords hashed using `bcrypt`.
* **Role-Based Access:** Middleware protection for `user` and `admin` roles.
* **CRUD Operations:** Create and Read tasks tied to specific user accounts.
* **API Versioning:** All endpoints follow the `/api/v1/` prefix.

## 🚀 Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
# Create a .env file with your PORT, MONGO_URI, and JWT_SECRET
node app.js
2. Frontend Setup
Bash
cd frontend
npm install
npm run dev
📈 Scalability & Future Improvements
To transform this into a production-ready system:

Caching: Implement Redis for frequently accessed tasks.

Load Balancing: Use Nginx to distribute traffic across Node.js instances.

Microservices: Transition Auth and Task logic into independent services.