// Marks tab and report card

function fillStudentList() {
  const select = $("markStudent");
  const chosen = select.value;
  select.length = 0;
  select.add(new Option("Choose a student", ""));
  students.forEach(s => select.add(new Option(`${s.roll} - ${s.name}`, s._id)));
  select.value = students.some(s => s._id === chosen) ? chosen : "";
}

async function loadMarks() {
  const student = students.find(s => s._id === $("markStudent").value);
  const list = $("markList");
  list.innerHTML = "";
  $("overall").textContent = "";
  $("cardTitle").textContent = student ? `Report card: ${student.name} (${student.roll}), ${student.branch}` : "Report card";
  if (!student) return emptyRow(list, 8, "Choose a student to see marks.");

  const card = await api(`/marks?student=${student._id}`);
  card.rows.forEach(m => {
    const remove = makeButton("Delete", "delete no-print", async () => {
      if (!confirm("Delete these marks?")) return;
      try {
        await api(`/marks/${m._id}`, "DELETE");
        await loadMarks();
      } catch (error) {
        showError(error);
      }
    });
    addRow(list, [m.semester, m.subject, m.internal, m.assignment, m.exam, m.total, m.grade, remove]);
  });
  if (!card.rows.length) emptyRow(list, 8, "No marks added yet.");
  else $("overall").textContent = `Overall percentage: ${card.percentage}%   |   Grade: ${card.grade}`;
}

$("markForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!$("markStudent").value) return showToast("Choose a student first", "error");
  try {
    await api("/marks", "POST", {
      student: $("markStudent").value,
      semester: $("mSemester").value,
      subject: $("mSubject").value,
      internal: $("mInternal").value,
      assignment: $("mAssignment").value,
      exam: $("mExam").value
    });
    ["mSubject", "mInternal", "mAssignment", "mExam"].forEach(id => $(id).value = "");
    showToast("Marks saved");
    await loadMarks();
  } catch (error) {
    showError(error);
  }
});

$("markStudent").addEventListener("change", () => loadMarks().catch(showError));
$("print").addEventListener("click", () => window.print());
