// Functions shared by all the tabs
const $ = id => document.getElementById(id);
let students = []; // all students, loaded from the server

// Send a request to the server and return its reply
async function api(url, method = "GET", body) {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body)
  });
  if (response.status === 401) location.href = "/login.html";
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}

// Small message that disappears after 2.5 seconds
let toastTimer;
function showToast(message, type = "success") {
  const toast = $("toast");
  toast.textContent = message;
  toast.className = `show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.className = "", 2500);
}
const showError = error => showToast(error.message, "error");

// Create an element with text (textContent keeps typed HTML from running)
function make(tag, text = "", className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function makeButton(label, className, onClick) {
  const button = make("button", label, className);
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

// Add a table row; each value is text or an element
function addRow(tbody, values) {
  const row = tbody.insertRow();
  values.forEach(v => row.insertCell().append(v));
  return row;
}

function emptyRow(tbody, columns, message) {
  const cell = tbody.insertRow().insertCell();
  cell.colSpan = columns;
  cell.className = "empty";
  cell.textContent = message;
}

// Coloured label for attendance percentage
function percentBadge(value) {
  if (value === null) return make("span", "Not marked");
  return make("span", value + "%" + (value < 75 ? " ⚠ Low" : ""), "badge " + (value >= 75 ? "good" : "low"));
}

// Dark mode, remembered in the browser
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  $("theme").textContent = dark ? "☀️ Light mode" : "🌙 Dark mode";
  localStorage.setItem("dark", dark);
}
$("theme").addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));
setTheme(localStorage.getItem("dark") === "true");

$("logout").addEventListener("click", async () => {
  await api("/logout", "POST");
  location.href = "/login.html";
});
