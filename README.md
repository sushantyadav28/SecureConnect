# SecureConnect – Secure Communication Platform

## Project Overview

SecureConnect is a secure communication platform developed using Node.js, Express.js, MongoDB, JWT Authentication, and Socket.IO.

The project provides secure user authentication, protected Notes API operations, role-based access control, and real-time messaging.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- JSON Web Token (JWT)
- bcrypt
- Socket.IO
- Node.js EventEmitter
- dotenv

## Features

1. **User Authentication**
   - User registration and login.
   - Password hashing using bcrypt.
   - JWT-based authentication.

2. **Protected Notes API**
   - Create notes.
   - View notes.
   - Update notes.
   - Delete notes.
   - Authenticated users can access their protected notes.

3. **Real-Time Chat**
   - Socket.IO communication.
   - JWT authentication for socket connections.
   - General chat room.
   - Real-time message broadcasting.

4. **Role-Based Access Control**
   - User and Admin roles.
   - Admin-only users API.
   - Unauthorized users receive an access-denied response.

5. **Event-Driven Architecture**
   - Node.js EventEmitter.
   - Events for user registration, note creation, and messages.

## Project Structure

```text
SecureConnect/
│
├── config/
├── events/
│   └── eventBus.js
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
├── models/
│   ├── noteModel.js
│   └── userModel.js
├── routes/
│   ├── authRoutes.js
│   ├── noteRoutes.js
│   └── adminRoutes.js
├── socket/
│   └── chatSocket.js
├── .env
├── .gitignore
├── chat-client.js
├── package.json
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sushantyadav28/SecureConnect
```

### 2. Open the project folder

```bash
cd SecureConnect
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root and add the required MongoDB connection string, database configuration, JWT secret, JWT expiration, and port.

Use the exact environment variable names expected by `config/database.js` and the authentication code.

**Do not upload your `.env` file to GitHub.**

### 5. Start the server

```bash
node server.js
```

The backend runs on port 5000 by default, unless configured otherwise.

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Login |
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Get user notes |
| GET | `/api/notes/:id` | Get a specific note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/admin/users` | Get all users (Admin only) |
| GET | `/api/health` | Check server health |

Protected routes require a valid JWT in the Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Real-Time Chat

After starting the backend, configure `chat-client.js` with a fresh JWT token locally and run:

```bash
node chat-client.js
```

The client connects to the authenticated general chat room and demonstrates real-time messaging.

## Security Implementations

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Role-based authorization.
- Environment variables for sensitive configuration.
- Authenticated Socket.IO connections.

## Author

**Sushant**
**2501350065**

B.Tech – CSE (Full Stack Development)
