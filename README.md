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

*Late attendance is counted as attended.*

## 🗄️ Database

