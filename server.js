const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const app = express();
app.use(express.json({ limit: "200kb" })); // read JSON (photos are small)
app.use(express.static("public")); // serve the HTML, CSS and JS files

// Login: a session remembers who has signed in
app.use(session({
  secret: crypto.randomBytes(32).toString("hex"),
  resave: false,
  saveUninitialized: false,
  cookie: { sameSite: "lax", maxAge: 60 * 60 * 1000 } // 1 hour
}));

// One admin account. Only the hashed password is kept for checking.
const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_HASH = bcrypt.hashSync(process.env.ADMIN_PASSWORD || "admin123", 10);

app.post("/login", async (req, res) => {
  const { username, password } = req.body || {};
  const ok = username === ADMIN_USER && await bcrypt.compare(String(password), ADMIN_HASH);
  if (!ok) return res.status(401).json({ message: "Wrong username or password" });
  req.session.isAdmin = true;
  res.json({ message: "Logged in" });
});

app.post("/logout", (req, res) => {
  req.session.destroy(() => res.json({ message: "Logged out" }));
});

// Every route below needs a logged-in admin
app.use(["/students", "/attendance", "/marks", "/dashboard"], (req, res, next) => {
  if (req.session.isAdmin) return next();
  res.status(401).json({ message: "Please log in" });
});

app.use("/students", require("./routes/students"));
app.use("/attendance", require("./routes/attendance"));
app.use("/marks", require("./routes/marks"));
app.use("/dashboard", require("./routes/dashboard"));

// Errors from any route above end up here
app.use((err, req, res, next) => {
  const message = err.code === 11000 ? "This record already exists (roll number must be unique)." : err.message;
  res.status(400).json({ message });
});

// Online hosts give PORT and MONGODB_URI; on your computer the defaults are used
const PORT = process.env.PORT || 3000;
const DB = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studentdb";

mongoose.connect(DB)
  .then(() => app.listen(PORT, () => console.log(`Connected. Open http://localhost:${PORT}`)))
  .catch(err => console.log("Could not connect to MongoDB:", err.message));