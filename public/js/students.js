// Students tab: add, view, edit, delete, search and filter
const fields = ["roll", "name", "email", "phone", "branch", "course", "year", "semester", "section", "cgpa", "status", "address"];
const PER_PAGE = 10;
let page = 1;
let editId = null;
let photo = ""; // the chosen picture as text

async function loadStudents() {
  students = await api("/students");
  fillFilter("deptFilter", students.map(s => s.branch));
  fillFilter("yearFilter", students.map(s => s.year));
  fillFilter("sectionFilter", students.map(s => s.section));
  renderStudents();
}

// Put each value once in a dropdown
function fillFilter(id, values) {
  const select = $(id);
  const chosen = select.value;
  const unique = [...new Set(values.filter(Boolean).map(String))].sort();
  select.length = 1; // keep only the "All" option
  unique.forEach(v => select.add(new Option(v, v)));
  select.value = unique.includes(chosen) ? chosen : "";
}

// Shrink the photo to a small square before saving it
$("photoInput").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const image = await createImageBitmap(file);
    const size = Math.min(image.width, image.height);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 150;
    canvas.getContext("2d").drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 150, 150);
    photo = canvas.toDataURL("image/jpeg", 0.8);
    showToast("Photo ready. Now save the student.");
  } catch {
    showToast("Please choose a picture file", "error");
  }
});

function resetForm() {
  $("studentForm").reset();
  editId = null;
  photo = "";
  $("saveBtn").textContent = "Add Student";
}
$("cancelBtn").addEventListener("click", resetForm);

$("studentForm").addEventListener("submit", async event => {
  event.preventDefault();
  const student = { photo };
  fields.forEach(f => student[f] = $(f).value.trim());
  try {
    if (editId === null) await api("/students", "POST", student);
    else await api(`/students/${editId}`, "PUT", student);
    showToast(editId === null ? "Student added" : "Student updated");
    resetForm();
    await loadStudents();
  } catch (error) {
    showError(error);
  }
});

function editStudent(student) {
  resetForm();
  fields.forEach(f => $(f).value = student[f] ?? "");
  photo = student.photo || "";
  editId = student._id;
  $("saveBtn").textContent = "Update Student";
  $("studentForm").scrollIntoView({ behavior: "smooth" });
}

async function deleteStudent(id) {
  if (!confirm("Delete this student with their attendance and marks?")) return;
  try {
    await api(`/students/${id}`, "DELETE");
    if (editId === id) resetForm();
    await loadStudents();
    showToast("Student deleted");
  } catch (error) {
    showError(error);
  }
}

// Picture, or the first letter of the name
function avatar(student) {
  if (!student.photo) return make("span", student.name[0].toUpperCase(), "avatar");
  const image = make("img", "", "avatar");
  image.src = student.photo;
  image.alt = student.name;
  return image;
}

// Popup with all details and attendance history
async function viewStudent(student) {
  try {
    const attendance = await api(`/attendance/student/${student._id}`);
    const body = $("detailsBody");
    body.replaceChildren(avatar(student), make("h2", student.name));
    const labels = { roll: "Roll number", email: "Email", phone: "Phone", branch: "Department", course: "Course",
      year: "Year", semester: "Semester", section: "Section", cgpa: "CGPA", status: "Status", address: "Address" };
    Object.entries(labels).forEach(([key, label]) => body.append(make("p", `${label}: ${student[key] || "-"}`)));
    body.append(make("h3", "Attendance"), percentBadge(attendance.percentage));
    attendance.records.slice(0, 30).forEach(r => body.append(make("p", `${r.date}: ${r.status}`)));
    $("details").showModal();
  } catch (error) {
    showError(error);
  }
}

function filteredStudents() {
  const text = $("search").value.toLowerCase();
  const dept = $("deptFilter").value, year = $("yearFilter").value, section = $("sectionFilter").value;
  const minCgpa = Number($("minCgpa").value);
  const key = $("sort").value;
  return students
    .filter(s =>
      [s.name, s.roll, s.email || ""].some(v => v.toLowerCase().includes(text)) &&
      (!dept || s.branch === dept) &&
      (!year || String(s.year) === year) &&
      (!section || s.section === section) &&
      s.cgpa >= minCgpa)
    .sort((a, b) => key === "cgpa" ? b.cgpa - a.cgpa : a[key].localeCompare(b[key], undefined, { numeric: true }));
}

function renderStudents() {
  const matches = filteredStudents();
  const totalPages = Math.max(1, Math.ceil(matches.length / PER_PAGE));
  page = Math.min(page, totalPages);

  const list = $("studentList");
  list.innerHTML = "";
  matches.slice((page - 1) * PER_PAGE, page * PER_PAGE).forEach(s => {
    const actions = make("div", "", "actions");
    actions.append(
      makeButton("View", "secondary", () => viewStudent(s)),
      makeButton("Edit", "", () => editStudent(s)),
      makeButton("Delete", "delete", () => deleteStudent(s._id))
    );
    const cgpa = make("span", s.cgpa, "badge " + (s.cgpa >= 8 ? "good" : s.cgpa >= 7 ? "ok" : "low"));
    addRow(list, [avatar(s), s.roll, s.name, s.branch, cgpa, actions]);
  });
  if (matches.length === 0) emptyRow(list, 6, "No students found. Add one or change the filters.");

  $("count").textContent = `${matches.length} of ${students.length} students match`;
  $("pageInfo").textContent = `Page ${page} of ${totalPages}`;
  $("prev").disabled = page === 1;
  $("next").disabled = page === totalPages;
}

// Save the filtered list as a file that opens in Excel
function downloadCSV() {
  // quotes keep commas inside a value; the ' stops Excel running it as a formula
  const clean = v => `"${String(v ?? "").replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`;
  const lines = filteredStudents().map(s => fields.map(f => clean(s[f])).join(","));
  const file = new Blob([[fields.join(","), ...lines].join("\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "students.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

["search", "deptFilter", "yearFilter", "sectionFilter", "minCgpa", "sort"].forEach(id =>
  $(id).addEventListener("input", () => { page = 1; renderStudents(); })
);
$("prev").addEventListener("click", () => { page--; renderStudents(); });
$("next").addEventListener("click", () => { page++; renderStudents(); });
$("download").addEventListener("click", downloadCSV);
