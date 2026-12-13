// Attendance tab

// Today's date in your own time zone, as YYYY-MM-DD
const now = new Date();
const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$("attDate").value = today;
$("attDate").max = today;
$("attMonth").value = today.slice(0, 7);

const activeStudents = () => students
  .filter(s => s.status !== "Inactive")
  .sort((a, b) => a.roll.localeCompare(b.roll, undefined, { numeric: true }));

// One row per student with a status dropdown
async function loadAttendance() {
  const date = $("attDate").value;
  const saved = await api(`/attendance?date=${date}`);
  const list = $("attList");
  list.innerHTML = "";
  activeStudents().forEach(s => {
    const select = document.createElement("select");
    ["Present", "Absent", "Late"].forEach(v => select.add(new Option(v, v)));
    select.value = saved.find(r => r.student === s._id)?.status || "Present";
    select.dataset.student = s._id;
    addRow(list, [s.roll, s.name, select]);
  });
  if (!list.rows.length) emptyRow(list, 3, "Add students first.");
}

async function loadReport() {
  const report = await api(`/attendance/report?month=${$("attMonth").value}`);
  const list = $("reportList");
  list.innerHTML = "";
  report
    .sort((a, b) => a.roll.localeCompare(b.roll, undefined, { numeric: true }))
    .forEach(r => addRow(list, [r.roll, r.name, r.present, r.late, r.absent, percentBadge(r.percentage)]));
}

$("saveAttendance").addEventListener("click", async () => {
  const records = [...$("attList").querySelectorAll("select")]
    .map(s => ({ student: s.dataset.student, status: s.value }));
  if (!$("attDate").value || !records.length) return showToast("Choose a date and add students", "error");
  try {
    $("saveAttendance").disabled = true;
    await api("/attendance", "PUT", { date: $("attDate").value, records });
    showToast("Attendance saved");
    await loadReport();
  } catch (error) {
    showError(error);
  } finally {
    $("saveAttendance").disabled = false;
  }
});

$("attDate").addEventListener("change", () => loadAttendance().catch(showError));
$("attMonth").addEventListener("change", () => loadReport().catch(showError));
