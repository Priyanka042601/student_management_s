Student Management System

A full-stack Student Management System built to practise backend development, authentication, database management, testing, containerization and DevOps workflows.

The project currently includes a REST API built with Node.js and Express, MongoDB integration, JWT authentication, role-based access control, automated testing, Docker containerization and cloud deployment.

Project Status

Backend: Completed
Frontend: In Progress
DevOps: In Progress

Tech Stack

Category

Technologies

Runtime

Node.js

Backend

Express.js

Database

MongoDB, MongoDB Atlas

ODM

Mongoose

Authentication

JWT

Password Hashing

bcryptjs

API Testing

Postman

Automated Testing

Jest, Supertest

Code Quality

ESLint

CI/CD

GitHub Actions

Containerization

Docker, Docker Compose

Deployment

Render

Version Control

Git, GitHub

Features

1. Authentication and Authorization

User registration and login.

Password hashing using bcryptjs.

JWT-based authentication.

Role-based access control.

Admin and Student roles.

Protected API routes.

2. Student Management

Create student records.

Retrieve student records.

Retrieve an individual student by ID.

Update student information.

Delete student records.

Access controlled through authentication and authorization middleware.

3. Database Management

MongoDB integration using Mongoose.

MongoDB Atlas cloud database.

Schema validation.

Environment-based database configuration.

4. Testing and Code Quality

Automated tests using Jest and Supertest.

API testing using Postman.

ESLint for code quality and consistency.

5. DevOps Implementation

Git and GitHub version control.

GitHub Actions CI workflow.

Dockerfile for backend containerization.

Docker Compose for running the backend and MongoDB.

Persistent MongoDB storage using Docker volumes.

Backend deployment on Render.

MongoDB Atlas integration with the deployed backend.

Project Structure

student_management_system/
│
├── backend/
│   ├── .github/
│   │   └── workflows/
│   │       └── ci.yml
│   │
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── models/
│   │   │   ├── Student.js
│   │   │   └── User.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── studentController.js
│   │   │   └── authControllers.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorMiddleware.js
│   │   │
│   │   ├── routes/
│   │   │   ├── studentRoutes.js
│   │   │   └── authRoutes.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── tests/
│   │   └── app.test.js
│   │
│   ├── Dockerfile
│   ├── compose.yaml
│   ├── .dockerignore
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
└── frontend/
    └── (Frontend development in progress)

Installation and Setup

Prerequisites

Install the following:

Node.js

npm

MongoDB or MongoDB Atlas account

Docker Desktop (optional)

Git

1. Clone the Repository

git clone <YOUR_GITHUB_REPOSITORY_URL>

2. Navigate to Backend

cd student_management_system/backend

3. Install Dependencies

npm install

4. Configure Environment Variables

Create a .env file inside the backend directory.

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_jwt_secret

JWT_EXPIRES_IN=1d

Never commit your .env file or expose database credentials and JWT secrets.

5. Start the Backend

npm run dev

The backend will run at:

http://localhost:5000

API Endpoints

Base URL:

http://localhost:5000

Authentication

Method

Endpoint

Description

POST

/api/auth/register

Register a student account

POST

/api/auth/login

Login and receive JWT

Student Management

Method

Endpoint

Description

GET

/api/students

Retrieve student records

GET

/api/students/:id

Retrieve a student by ID

POST

/api/students

Create a student record

PUT

/api/students/:id

Update a student record

DELETE

/api/students/:id

Delete a student record

Note: Student endpoint access is controlled by authentication and role-based authorization middleware. Use a valid JWT in the Authorization header:

Authorization: Bearer <your_jwt_token>

Refer to the route definitions for the exact permissions assigned to each role.

Running with Docker

Make sure Docker Desktop is running.

Configure the required environment variables in your .env file for Docker Compose.

Start the containers:

docker compose up -d --build

Check running containers:

docker compose ps

View logs:

docker compose logs -f

Stop containers:

docker compose down

MongoDB data is stored in a persistent Docker volume.

Automated Testing

Run tests:

npm test

Run ESLint:

npm run lint

The project also uses GitHub Actions to automate checks when code is pushed or a pull request is opened.

Deployment

The backend is deployed on Render and connected to MongoDB Atlas.
