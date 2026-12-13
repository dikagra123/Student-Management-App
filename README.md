# Student Management System

A web app to add, view, search, edit and delete student records.

## Features
- Admin login and logout (session based, password checked with bcrypt)
- Student records with photo, contact details, course, year, semester and section
- Search by name, roll number or email; filter by department, year, section and CGPA
- Pagination, sorting and CSV download
- Daily attendance (Present / Late / Absent), history, monthly report and below-75% alert
- Internal, assignment and exam marks, grades and a printable report card
- Dashboard with totals, charts, recent registrations and attendance shortage
- Dark mode and pop-up messages

## Technologies
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Login: express-session and bcryptjs

## Project structure
```
student-app/
├── public/
│   ├── index.html       # the four tabs
│   ├── login.html       # admin login page
│   ├── style.css        # styling
│   └── js/              # common, students, attendance, marks, dashboard
├── routes/              # students, attendance, marks, dashboard
├── models.js            # MongoDB schemas
├── helpers.js           # percentage and grade calculations
├── server.js            # Express server and login
└── package.json
```

## Setup
1. Install [Node.js](https://nodejs.org) (LTS).
2. Install [MongoDB Community Server](https://www.mongodb.com/try/download/community) and make sure it is running.
3. Open a terminal in the project folder.
4. Install the packages:
   ```
   npm install
   ```
5. Start the server:
   ```
   npm start
   ```
6. Open http://localhost:3000 and log in with `admin` / `admin123` (demo only; set ADMIN_USER and ADMIN_PASSWORD to change it)

## API routes
| Method | Route | Action |
|---|---|---|
| POST | /login, /logout | Log in or out |
| GET, POST | /students | List or add students |
| PUT, DELETE | /students/:id | Update or delete a student |
| GET, PUT | /attendance | Read or save one day |
| GET | /attendance/report | Monthly report |
| GET | /attendance/student/:id | One student's history |
| GET, POST | /marks | Report card or save marks |
| DELETE | /marks/:id | Delete marks |
| GET | /dashboard | Dashboard numbers |

## Student fields
Required: roll (unique), name, department, CGPA (0 to 10).

Optional: email, phone, course, year, semester, section, address, photo. Status is Active or Inactive.

## Grades
Each subject is out of 100 (internal 30, assignment 20, exam 50).
A+ 90+, A 80+, B 70+, C 60+, D 40+, otherwise F. Late counts as attended.

## View the data
Connect MongoDB Compass to `mongodb://127.0.0.1:27017` and open `studentdb` > `students`.

## Limitations
This is a learning project with one demo admin account. Do not put it online with real student data.

## Future improvements
- Multiple users and roles
- Hosting with MongoDB Atlas
