

#  EdTech Learning Task Manager

*A full-stack role-based learning task management system*

---

##  Project Overview

This project is a **Role-Based Learning Task Manager** built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js).

It follows a **Student–Teacher relationship**:

| Role        | Permissions                                                                               |
| ----------- | ----------------------------------------------------------------------------------------- |
| **Student** | Can create, view, update, and delete **only their own tasks**                             |
| **Teacher** | Can view tasks of assigned students and modify **only the tasks they personally created** |

---

##  Project Structure

```
EdTech-Learning-Task-Manager/
│
├── server/                  # Backend (Node + Express + MongoDB)
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── validators/
│   ├── seed.js
│   └── server.js
│
├── client/                  # Frontend (React)
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## ⚙ Tech Stack

| Technology        | Purpose          |
| ----------------- | ---------------- |
| React.js          | Frontend UI      |
| Node.js           | Backend Server   |
| Express.js        | API Development  |
| MongoDB           | Database         |
| JWT               | Authentication   |
| bcrypt.js         | Password Hashing |
| Mongoose          | MongoDB ORM      |
| Express-Validator | Input Validation |

---

##  Role-Based Authorization

###  Student

* Can create, view, update, and delete **only their own tasks**

###  Teacher

* Can view all tasks of assigned students
* Can edit/delete **only tasks they personally created**

---

##  Backend Setup (server/)

1 Go to server folder:

```bash
cd server
```

2️ Install dependencies:

```bash
npm install
```

3️ Create a `.env` file:

```
MONGO_URI=your_mongodb_url_here
JWT_SECRET=your_secret_key_here
PORT=5000
```

4️ Seed database (optional):

```bash
npm run seed
```

5️ Start backend:

```bash
npm run dev
```

*Server runs at:*  [http://localhost:5000](http://localhost:5000)

---

##  Frontend Setup (client/)

1️ Go to client folder:

```bash
cd client
```

2️ Install dependencies:

```bash
npm install
```

3️ Start frontend:

```bash
npm start
```

*Frontend runs at:*  [http://localhost:3000](http://localhost:3000)

---

 API Testing (Postman / Thunder Client)

 Login (Teacher / Student)

```http
POST /auth/login
```

Response:

```json
{
  "success": true,
  "token": "JWT_TOKEN_HERE"
}
```

 Get Tasks (Depends on Role)

```http
GET /tasks
Authorization: Bearer JWT_TOKEN
```



 Bonus Features

* Date filtering (overdue / this week)
* Pagination for teacher task view
* Responsive UI using Tailwind
* MongoDB Atlas cloud deployment





---
AI Assistance Disclosure

*AI was used to assist with:*

* Backend folder structure
* Role-based logic implementation
* README formatting

*I personally implemented & fully understand:*

* MongoDB configuration & testing
* JWT authentication
* Task CRUD functionality
* React frontend integration

> ⚠ I confirm that I fully understand all the code and can explain it during the interview.

---

##  Known Issues / Future Improvements

* Enhance UI with Material UI / Tailwind
* Add task priority levels
* Add notifications / reminders
* Add teacher–student chat
* Add attendance tracking

---

##  Contact

 Email: [yharikareddy7@gmail.com]
 Name: Harika 
 Role: Full-Stack Developer (Fresher)



