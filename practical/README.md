# JWT Authentication & Profile API

## 📌 Project Description

This project is a RESTful API built using Node.js, Express.js, and MongoDB. It provides user registration, login, password hashing, JWT authentication, and a protected user profile API.

## 🚀 Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt.js
- dotenv
- Postman

## 📂 Project Structure

```text
jwt-lab/
│
├── models/
│   └── User.js
│
├── middleware/
│   └── auth.js
│
├── .env
├── server.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

**Step 1: Clone the Repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to Project Folder**

```bash
cd jwt-lab
```

**Step 3: Install Dependencies**

```bash
npm install
```

**Step 4: Configure Environment Variables**

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jwt_lab
JWT_SECRET=your_secret_key
```

**Step 5: Start MongoDB**

Make sure MongoDB is running on your system.

**Step 6: Run the Project**

```bash
node server.js
```

Server will run at:

`http://localhost:5000`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Home API |
| POST | `/register` | Register new user |
| POST | `/login` | User login |
| GET | `/profile` | Get user profile |

## 📝 API Testing Using Postman

### 1. Register User

**POST** `/register`

Request Body:

```json
{
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "password": "123456"
}
```

### 2. Login User

**POST** `/login`

Request Body:

```json
{
  "email": "rahul@gmail.com",
  "password": "123456"
}
```

After successful login, the API generates a JWT token.

### 3. Get User Profile

**GET** `/profile`

- Open the Authorization tab in Postman.
- Select Bearer Token.
- Paste the JWT token received from login.
- Click Send.

The API returns the authenticated user's profile details.

## 🔐 Features

- User Registration
- User Login
- Password Hashing using Bcrypt
- JWT Token Generation
- JWT Authentication Middleware
- Protected Profile API
- MongoDB Database Integration
- Error Handling

## 📦 NPM Packages

```bash
npm install express mongoose bcryptjs jsonwebtoken dotenv
npm install nodemon --save-dev
```

## 👩‍💻 Author

**Frontend & Backend Developer**

## 📄 License

This project is created for educational and practical learning purposes.