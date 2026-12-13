const router = require("express").Router();
const { Student, Attendance, Mark } = require("../models");
const { summarise, totalOf, gradeOf } = require("../helpers");

// Count how many times each value appears
function countBy(values) {
  const result = {};
  values.forEach(v => result[v] = (result[v] || 0) + 1);
  return result;
}

router.get("/", async (req, res) => {
  const students = await Student.find().sort({ _id: -1 }); // newest first
  const attendance = await Attendance.find();
  const marks = await Mark.find();

  const subjects = {};
  marks.forEach(m => (subjects[m.subject] ||= []).push(totalOf(m)));
  const subjectAverage = {};
  Object.entries(subjects).forEach(([name, list]) => {
    subjectAverage[name] = Number((list.reduce((a, b) => a + b, 0) / list.length).toFixed(1));
  });

  const shortage = students
    .map(s => ({ roll: s.roll, name: s.name, ...summarise(attendance.filter(r => String(r.student) === String(s._id))) }))
    .filter(s => s.percentage !== null && s.percentage < 75);

  res.json({
    total: students.length,
    active: students.filter(s => s.status !== "Inactive").length,
    inactive: students.filter(s => s.status === "Inactive").length,
    courses: new Set(students.map(s => s.course).filter(Boolean)).size,
    departments: new Set(students.map(s => s.branch)).size,
    attendance: summarise(attendance).percentage,
    byDepartment: countBy(students.map(s => s.branch)),
    grades: countBy(marks.map(m => gradeOf(totalOf(m)))),
    subjectAverage,
    shortage,
    recent: students.slice(0, 5).map(s => ({ roll: s.roll, name: s.name, branch: s.branch }))
  });
});

module.exports = router;
