# Auth Notes Assignment

A simple full-stack internship backend project built using Node.js, Express.js, MongoDB, and React.

This project includes JWT authentication, role-based access control, protected routes, and Notes CRUD APIs.

---

## Features

* User Registration & Login
* Password Hashing using bcrypt
* JWT Authentication
* Cookie-based Authentication
* Role-Based Access (User & Admin)
* Protected Routes using Middleware
* Notes CRUD APIs
* MongoDB Database Integration
* Simple React Frontend
* API Versioning (`/api/v1`)
* Error Handling & Validation

---

## Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* cookie-parser

### Frontend

* React.js
* Axios

---

## Folder Structure

```bash
project/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── vercel.json
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── App.js
│
├── docs/
│   └── postman_collection.json
│
└── README.md
```

---

## Authentication Flow

1. User registers
2. Password gets hashed using bcrypt
3. User logs in
4. JWT token generated
5. Token stored in cookies
6. Protected routes accessed using middleware

---

## Role-Based Access

### User

* Can create notes
* Can view only own notes
* Can update/delete own notes

### Admin

* Can view all users' notes
* Can manage notes

---

## API Routes

### Auth Routes

| Method | Route                   |
| ------ | ----------------------- |
| POST   | `/api/v1/auth/register` |
| POST   | `/api/v1/auth/login`    |
| GET    | `/api/v1/auth/logout`   |

---

### Notes Routes

| Method | Route                  |
| ------ | ---------------------- |
| POST   | `/api/v1/notes/create` |
| GET    | `/api/v1/notes`        |
| PUT    | `/api/v1/notes/:id`    |
| DELETE | `/api/v1/notes/:id`    |

---

## Environment Variables

Create a `.env` file:

```env
PORT=3000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

---

## Installation

### Backend

```bash
npm install
npm start
```

### Frontend

```bash
npm install
npm run dev
```

---

## API Documentation

Postman Collection available inside:

```bash
/docs/postman_collection.json
```

---

## Scalability Note

This project can be scaled in the future using:

* Microservices Architecture
* Redis Caching
* Load Balancing
* Cloud Deployment
* Database Optimization

---

## Deployment

Frontend and backend deployed using Vercel.

---

## Author

Aryan RTP
