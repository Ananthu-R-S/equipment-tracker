Equipment Tracker

A simple web application to manage and monitor equipment. Users can add, view, update, and delete equipment details, while real-time updates keep multiple users' screens synchronized.

Features

- User registration and login.
- Add new equipment.
- View all equipment.
- Edit equipment details.
- Delete equipment.
- Update equipment status.
- Search equipment.
- Dashboard with equipment status summary.
- Real-time updates using Socket.IO.
- MongoDB database integration.
- Docker support.

Technologies Used

Frontend

- React
- JavaScript
- CSS
- Axios
- Socket.IO Client

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JWT Authentication
- bcryptjs

Tools

- Visual Studio Code
- Postman
- Docker

Project Structure
```
Equipment tracker/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── Dockerfile
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── .dockerignore
│
├── docker-compose.yml
└── README.md
```
Running the Project Using Docker

Requirements

- Docker Desktop
- Docker Compose

Steps

1. Clone or download this repository.
2. Open the project folder in the terminal.
3. Start the application:

docker compose up --build

4. Open the application in your browser:

http://localhost:5173

The backend runs on port "4000", and MongoDB runs on port "27017".

To stop the application:

docker compose down

Running Locally

Backend

cd backend

npm install

npm run dev

Configure the backend ".env" file with the required port, MongoDB connection URL, client URL, and JWT secret.

Frontend

Open another terminal:

cd frontend

npm install

npm run dev

Open "http://localhost:5173" in your browser.

Make sure MongoDB is running locally when using this method.

Equipment Status

The application supports three equipment statuses:

- Available
- In Use
- Maintenance

## API Endpoints

| Method | Endpoint | Description |
|:---:|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/equipment` | Get all equipment |
| GET | `/api/equipment/:id` | Get equipment by ID |
| POST | `/api/equipment` | Add equipment |
| PUT | `/api/equipment/:id` | Update equipment |
| DELETE | `/api/equipment/:id` | Delete equipment |

Equipment API endpoints require authentication.

Real-Time Functionality

Socket.IO is used to broadcast equipment creation, updates, and deletion events to connected browser clients. This allows multiple open tabs to receive changes without manually refreshing the page.

Author

Developed as an Equipment Tracker assignment using React, Node.js, Express, MongoDB, and Docker.

Demo Login Credentials

Username: admin

Password: admin123

If the credentials are not recognised when running the
application for the first time, please register using
the same credentials.

Note: These credentials are provided only for project demonstration.

Project Demo Video

Watch the complete demonstration of the Equipment Tracker application:

https://drive.google.com/file/d/1Q6rnmsbo_sm3Xv0UclsUJlpD8ZwqGvay/view?usp=drive_link

The video covers:
- User registration and login
- Equipment dashboard
- Adding, updating, and deleting equipment
- Equipment status management
- Real-time updates using Socket.IO
- Backend implementation
- Docker setup and execution
