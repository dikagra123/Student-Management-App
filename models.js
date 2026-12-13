// The shape of the data stored in MongoDB
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  roll:     { type: String, required: true, unique: true },
  name:     { type: String, required: true },
  branch:   { type: String, required: true }, // department
  cgpa:     { type: Number, required: true, min: 0, max: 10 },
  email:    { type: String, match: [/^$|^\S+@\S+\.\S+$/, "Enter a valid email"] },
  phone:    { type: String, match: [/^$|^\d{10}$/, "Phone number must be 10 digits"] },
  course:   String,
  year:     { type: Number, min: 1, max: 5 },
  semester: { type: Number, min: 1, max: 10 },
  section:  String,
  address:  String,
  status:   { type: String, enum: ["Active", "Inactive"], default: "Active" },
  // small JPEG picture saved as text
  photo:    { type: String, match: [/^$|^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/, "Invalid photo"] }
});

// One record per student per day
const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  date:    { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  status:  { type: String, required: true, enum: ["Present", "Absent", "Late"] }
});
attendanceSchema.index({ student: 1, date: 1 }, { unique: true });

// One record per student per subject per semester
const markSchema = new mongoose.Schema({
  student:    { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  semester:   { type: Number, required: true, min: 1, max: 10 },
  subject:    { type: String, required: true, trim: true },
  internal:   { type: Number, required: true, min: 0, max: 30 },
  assignment: { type: Number, required: true, min: 0, max: 20 },
  exam:       { type: Number, required: true, min: 0, max: 50 }
});
markSchema.index({ student: 1, semester: 1, subject: 1 }, { unique: true });

module.exports = {
  Student: mongoose.model("Student", studentSchema),
  Attendance: mongoose.model("Attendance", attendanceSchema),
  Mark: mongoose.model("Mark", markSchema)
};
