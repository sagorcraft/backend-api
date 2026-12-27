# Todo & Authentication Backend REST API

A complete, secure, and scalable RESTful Backend API built with **Node.js**, **Express 5**, and **MongoDB**. It features full user authentication (Registration, OTP Email Verification, Login, Forgot & Reset Password with JWT) and complete Todo management with image uploads, role-based access, priority filtering, and regex search.

---

## 🚀 Features

- **User Authentication & Security:**
  - User registration with password hashing (`bcrypt`).
  - 6-digit OTP generation and email verification (`nodemailer` & `otp-generator`).
  - JWT-based authentication and password reset flow.
  - Role-based access control (`admin`, `viewer`, `editor`).
- **Todo & Category Management:**
  - Full CRUD operations for Todos (Create, Read, Update, Delete).
  - Category creation and population with Todos and Owners.
  - Priority-based filtering (`low`, `medium`, `high`).
  - Real-time dynamic Regex search across Todo titles, descriptions, priorities, statuses, subtasks, categories, and owners.
- **File Uploads:**
  - Image attachment support for Todos using `multer`.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js (v5)
- **Database:** MongoDB & Mongoose
- **Authentication:** JSON Web Token (JWT) & Bcrypt
- **Email Service:** Nodemailer & OTP Generator
- **File Handling:** Multer

---

## 📂 Project Structure

```text
├── config/
│   └── db.js
├── controllers/
│   ├── categoryController.js
│   ├── deleteTodoController.js
│   ├── forgotPasswordController.js
│   ├── getAllTodoController.js
│   ├── getTodoByPriorityController.js
│   ├── loginController.js
│   ├── registerController.js
│   ├── resetPasswordController.js
│   ├── searchTodoController.js
│   ├── todoCreateController.js
│   ├── updateTodoController.js
│   └── userVerify.js
├── middleware/
│   ├── adminMiddleware.js
│   └── multerMiddleware.js
├── models/
│   ├── categoryModel.js
│   ├── todoModel.js
│   └── userModels.js
├── routes/
│   ├── index.js
│   ├── authRoutes.js
│   ├── categoryRoutes.js
│   └── todoRoutes.js
├── uploads/
├── utils/
│   └── nodemailer.js
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## ⚙️ Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com
   cd your-repo-name
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add the following variables:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_email_app_password
   ```

4. **Run the server:**
   - Development mode:
     ```bash
     npm run dev
     ```
   - Production mode:
     ```bash
     npm start
     ```

---

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint                  | Description                                   |
| :----- | :------------------------ | :-------------------------------------------- |
| `POST` | `/registration`           | Register a new user and send verification OTP |
| `POST` | `/otp-verify`             | Verify user account using OTP and token       |
| `POST` | `/login`                  | Authenticate user and return access token     |
| `POST` | `/forgot/password/:email` | Send password reset link/token via email      |
| `POST` | `/reset/password/:token`  | Reset password using valid reset token        |

### Category Routes

| Method | Endpoint           | Description                        |
| :----- | :----------------- | :--------------------------------- |
| `POST` | `/create/category` | Create a new category (Admin only) |

### Todo Routes

| Method   | Endpoint                     | Description                                               |
| :------- | :--------------------------- | :-------------------------------------------------------- |
| `POST`   | `/create/todo`               | Create a new Todo with optional photo upload (Admin only) |
| `GET`    | `/all/todo`                  | Get all Todos with populated category and owner           |
| `GET`    | `/all/todo/:priority`        | Filter Todos by priority (`low`, `medium`, `high`)        |
| `GET`    | `/searchtodo?search=keyword` | Search Todos across all fields, categories, and owners    |
| `POST`   | `/update/todo/:id`           | Update a Todo by ID with optional photo update            |
| `DELETE` | `/delete/todo/:id`           | Delete a Todo or remove only its attached image           |

---

## 👤 Author

**Sagor**
