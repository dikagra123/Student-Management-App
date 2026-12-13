// Dashboard tab, and switching between tabs

// Simple bar chart made with divs
function drawChart(id, data, max) {
  const chart = $(id);
  chart.innerHTML = "";
  const entries = Object.entries(data).sort();
  if (!entries.length) return chart.append(make("p", "No data yet", "empty"));
  const biggest = max || Math.max(...entries.map(e => e[1]));
  entries.forEach(([label, value]) => {
    const track = make("div");
    const bar = make("div", "", "bar");
    bar.style.width = (value / biggest) * 100 + "%";
    track.append(bar);
    const row = make("div", "", "bar-row");
    row.append(make("span", label), track, make("b", value));
    chart.append(row);
  });
}

function fillList(id, items, message) {
  $(id).replaceChildren(...(items.length ? items : [message]).map(text => make("li", text)));
}

async function loadDashboard() {
  const d = await api("/dashboard");
  const stats = [
    ["Total students", d.total], ["Active", d.active], ["Inactive", d.inactive],
    ["Departments", d.departments], ["Courses", d.courses],
    ["Attendance", d.attendance === null ? "-" : d.attendance + "%"]
  ];
  $("stats").replaceChildren(...stats.map(([label, value]) => {
    const card = make("div", label);
    card.append(make("b", value));
    return card;
  }));
  drawChart("deptChart", d.byDepartment);
  drawChart("subjectChart", d.subjectAverage, 100);
  drawChart("gradeChart", d.grades);
  fillList("recent", d.recent.map(s => `${s.roll} - ${s.name} (${s.branch})`), "No students yet");
  fillList("shortage", d.shortage.map(s => `${s.roll} - ${s.name}: ${s.percentage}%`), "No shortage");
}

// Show one tab and load its latest data
async function showTab(name) {
  document.querySelectorAll("section").forEach(s => s.hidden = s.id !== name);
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
  try {
    await loadStudents();
    if (name === "dashboard") await loadDashboard();
    if (name === "attendance") await Promise.all([loadAttendance(), loadReport()]);
    if (name === "marks") { fillStudentList(); await loadMarks(); }
  } catch (error) {
    showError(error);
  }
}

document.querySelectorAll("nav button").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
showTab("dashboard");
