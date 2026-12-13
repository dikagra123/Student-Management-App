const router = require("express").Router();
const { Student, Attendance, Mark } = require("../models");

router.get("/", async (req, res) => {
  res.json(await Student.find());
});

router.post("/", async (req, res) => {
  res.status(201).json(await Student.create(req.body));
});

router.put("/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true
  });
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

router.delete("/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });
  // also remove this student's attendance and marks
  await Attendance.deleteMany({ student: student._id });
  await Mark.deleteMany({ student: student._id });
  res.json({ message: "Deleted" });
});

module.exports = router;
