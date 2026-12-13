// Calculations used by more than one route

// Late counts as attended
function summarise(records) {
  const count = status => records.filter(r => r.status === status).length;
  const present = count("Present"), late = count("Late"), absent = count("Absent");
  const total = records.length;
  const percentage = total ? Number((((present + late) / total) * 100).toFixed(1)) : null;
  return { present, late, absent, total, percentage };
}

// Each subject is out of 100: internal 30 + assignment 20 + exam 50
const totalOf = m => m.internal + m.assignment + m.exam;

function gradeOf(percentage) {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 40) return "D";
  return "F";
}

module.exports = { summarise, totalOf, gradeOf };
