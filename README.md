# Employee Management System

A full-stack Employee Management System built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. This application helps manage employee records through a user-friendly dashboard with authentication and employee management functionality.

## 🚀 Technologies Used

### Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- RESTful APIs
- JWT Authentication
- bcryptjs

### Database
- MongoDB
- Mongoose

### Tools
- Git & GitHub
- Visual Studio Code
- Postman
- MongoDB Atlas

## ✨ Features

- User Registration and Login
- JWT-based Authentication
- Protected Routes
- Employee Dashboard
- Display Employee Records
- Add New Employees
- Update Employee Details
- Delete Employee Records
- Search Employees by ID, Name, Email, Department and Designation
- Active and Inactive Employee Status
- Employee Statistics
- Responsive Dashboard UI

## 📂 Project Structure

```text
mern-employee-management-system/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   └── employees/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/amayathottolipoyil-creator/mern-employee-management-system.git
```

### 2. Navigate to the Project

```bash
cd mern-employee-management-system
```

### 3. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Configure your MongoDB connection string and a strong JWT secret.

Start the backend server:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 4. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | User login |

### Employee Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| POST | `/api/employees` | Add a new employee |
| GET | `/api/employees/:id` | Get employee by ID |
| PUT | `/api/employees/:id` | Update employee |
| PATCH | `/api/employees/:id` | Partially update employee |
| DELETE | `/api/employees/:id` | Delete employee |

Employee endpoints require authentication.

## 🔐 Environment Variables

Never commit your `.env` file or expose database credentials and JWT secrets publicly.

Add `.env` to `.gitignore`.

## 📸 Screenshots

Add screenshots of your application here to showcase the user interface.

Suggested screenshots:
- Login Page
- Registration Page
- Employee Dashboard
- Add Employee Form
- Edit Employee Form

Example:

```markdown
![Employee Dashboard](screenshots/dashboard.png)
```

## 🎯 Future Enhancements

- Department and Status Filters
- Pagination
- Role-Based Access Control
- Advanced Form Validation
- Improved Error Handling
- Unit and Integration Testing

## 👩‍💻 Developer

**Amaya TP**

Full Stack Software Developer

**Technologies:** React.js | JavaScript | PHP | Laravel | Node.js | Express.js | MongoDB | MySQL

GitHub: [amayathottolipoyil-creator](https://github.com/amayathottolipoyil-creator)

---

⭐ If you find this project useful, feel free to explore the repository!
