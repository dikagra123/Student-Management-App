const router = require("express").Router();
const { Student, Attendance } = require("../models");
const { summarise } = require("../helpers");

// Attendance already marked for one date: /attendance?date=2026-12-13
router.get("/", async (req, res) => {
  res.json(await Attendance.find({ date: String(req.query.date) }));
});

// Save attendance for one date (saving again updates it)
router.put("/", async (req, res) => {
  const { date, records } = req.body || {};
  if (!date || !Array.isArray(records)) return res.status(400).json({ message: "Date and records are required" });
  for (const r of records) {
    await Attendance.findOneAndUpdate(
      { student: r.student, date },
      { status: r.status },
      { upsert: true, runValidators: true }
    );
  }
  res.json({ message: "Saved" });
});

// Report for every student: /attendance/report?month=2026-12 (no month = all time)
router.get("/report", async (req, res) => {
  const month = String(req.query.month || "");
  const all = await Attendance.find();
  const records = all.filter(r => r.date.startsWith(month));
  const students = await Student.find();
  res.json(students.map(s => ({
    _id: s._id, roll: s.roll, name: s.name,
    ...summarise(records.filter(r => String(r.student) === String(s._id)))
  })));
});

// History of one student
router.get("/student/:id", async (req, res) => {
  const records = await Attendance.find({ student: req.params.id }).sort({ date: -1 });
  res.json({ records, ...summarise(records) });
});

module.exports = router;
