# 📝 Todo Management Backend API

A complete and scalable RESTful Backend API for managing daily tasks (Todos), built with **Node.js**, **Express.js**, and **MongoDB**. It follows the **MVC (Model-View-Controller)** architecture and includes authentication, image uploads, and advanced search capabilities.

## 🚀 Features
* **User Authentication:** Secure registration & login with JWT (JSON Web Token) and OTP verification.
* **Role-Based Authorization:** Middleware protection for Admin and Editor/User roles.
* **Todo CRUD Operations:** Create, Read, Update, and Delete tasks seamlessly.
* **Image Management:** Upload task-related images and delete images independently without removing the entire task.
* **Search & Filter:** Search todos dynamically by keywords.

## 🛠️ Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB & Mongoose
* **Authentication:** JWT & OTP Verification
* **File Handling:** Multer

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com](https://github.com/sagorcraft/backend-api.git)
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. **Run the server:**
   ```bash
   npm run dev
   ```
