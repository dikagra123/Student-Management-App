const router = require("express").Router();
const { Student, Mark } = require("../models");
const { totalOf, gradeOf } = require("../helpers");

// Report card of one student: /marks?student=ID
router.get("/", async (req, res) => {
  const marks = await Mark.find({ student: String(req.query.student) }).sort({ semester: 1, subject: 1 });
  const rows = marks.map(m => ({ ...m.toObject(), total: totalOf(m), grade: gradeOf(totalOf(m)) }));
  const percentage = rows.length
    ? Number((rows.reduce((sum, r) => sum + r.total, 0) / rows.length).toFixed(1))
    : null;
  res.json({ rows, percentage, grade: rows.length ? gradeOf(percentage) : null });
});

// Add marks (same student, semester and subject updates the old entry)
router.post("/", async (req, res) => {
  const { student, semester, subject, internal, assignment, exam } = req.body || {};
  if (!await Student.findById(student)) return res.status(404).json({ message: "Student not found" });
  if ([semester, subject, internal, assignment, exam].some(v => v === undefined || v === "")) {
    return res.status(400).json({ message: "Please fill in all fields" });
  }
  await Mark.findOneAndUpdate(
    { student, semester, subject: String(subject).trim() },
    { internal, assignment, exam },
    { upsert: true, runValidators: true }
  );
  res.status(201).json({ message: "Saved" });
});

router.delete("/:id", async (req, res) => {
  await Mark.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
