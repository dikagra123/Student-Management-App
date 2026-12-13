<<<<<<< HEAD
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
=======
# 🎓 Student Management System

A web-based **Student Management System** that helps administrators manage student information, attendance, academic performance, and reports through a simple and user-friendly dashboard.

## ✨ Features

### 👨‍🎓 Student Management
- Add, view, edit, and delete student records.
- Store student photos and contact details.
- Manage department, course, year, semester, and section.
- Search students by name, roll number, or email.
- Filter records by department, year, section, and CGPA.
- Pagination, sorting, and CSV export.

### 🔐 Admin Authentication
- Admin login and logout.
- Session-based authentication using `express-session`.
- Password hashing and verification using `bcryptjs`.

### 📅 Attendance Management
- Mark daily attendance (Present / Late / Absent).
- View individual student attendance history.
- Generate monthly attendance reports.
- Automatically identify students with attendance below 75%.

### 📊 Marks & Report Cards
- Manage internal, assignment, and examination marks.
- Automatically calculate total marks and grades.
- Generate printable student report cards.

### 📈 Dashboard & Analytics
- Display total students and other key statistics.
- Visualize student and attendance data using charts.
- View recent student registrations.
- Track attendance shortages.

### 🎨 User Interface
- Simple and responsive dashboard.
- Dark mode support.
- Pop-up notifications for user actions.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API and server |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| express-session | Session management |
| bcryptjs | Password hashing |

## 📁 Project Structure

```text
student-app/
│
├── public/
│   ├── index.html
│   ├── login.html
│   ├── style.css
│   └── js/
│       ├── common.js
│       ├── students.js
│       ├── attendance.js
│       ├── marks.js
│       └── dashboard.js
│
├── routes/
│   ├── students.js
│   ├── attendance.js
│   ├── marks.js
│   └── dashboard.js
│
├── models.js
├── helpers.js
├── server.js
└── package.json
```


## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/login` | Admin login |
| POST | `/logout` | Admin logout |
| GET | `/students` | Fetch all students |
| POST | `/students` | Add a student |
| PUT | `/students/:id` | Update student details |
| DELETE | `/students/:id` | Delete a student |
| GET | `/attendance` | Fetch attendance |
| PUT | `/attendance` | Save daily attendance |
| GET | `/attendance/report` | Generate monthly report |
| GET | `/attendance/student/:id` | Student attendance history |
| GET | `/marks` | Fetch marks and report cards |
| POST | `/marks` | Save student marks |
| DELETE | `/marks/:id` | Delete marks |
| GET | `/dashboard` | Fetch dashboard statistics |

## 📝 Student Information

**Required Fields:**
- Roll Number (Unique)
- Name
- Department
- CGPA (0–10)

**Optional Fields:**
- Email
- Phone Number
- Course
- Year
- Semester
- Section
- Address
- Profile Photo

Student status can be Active or Inactive.

## 🎯 Grading System

Each subject is evaluated out of 100 marks.

| Component | Marks |
|---|---:|
| Internal | 30 |
| Assignment | 20 |
| Examination | 50 |
| **Total** | **100** |

### Grade Criteria

| Marks | Grade |
|---|---|
| 90 and above | A+ |
| 80–89 | A |
| 70–79 | B |
| 60–69 | C |
| 40–59 | D |
| Below 40 | F |

👩‍💻 Author

Diksha Agrawal

>>>>>>> c11c7a0bd9f6adda1f608809ce14f8c344c549b7
