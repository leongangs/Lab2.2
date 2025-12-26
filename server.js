const express = require("express");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

db.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err.message);
    process.exit(1);
  }
  console.log("Connected to MySQL");
});

// Home
app.get("/", (req, res) => {
  res.send("Welcome to the Student API (SQL Version)");
});

// GET all students
app.get("/api/student", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET student by id
app.get("/api/student/:id", (req, res) => {
  const id = Number(req.params.id);

  db.query("SELECT * FROM students WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "Student not found" });

    res.json(results[0]);
  });
});

// POST create student
app.post("/api/student", (req, res) => {
  const { name, gpa, age } = req.body;

  if (!name || gpa === undefined || age === undefined) {
    return res.status(400).json({
      message: "name, gpa and age are required",
    });
  }

  const sql = "INSERT INTO students (name, gpa, age) VALUES (?, ?, ?)";
  db.query(sql, [name, gpa, age], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({
      id: result.insertId,
      name,
      gpa: Number(gpa),
      age: Number(age),
    });
  });
});

// PUT update student
app.put("/api/student/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, gpa, age } = req.body;

  if (!name || gpa === undefined || age === undefined) {
    return res.status(400).json({
      message: "name, gpa and age are required",
    });
  }

  const sql = "UPDATE students SET name = ?, gpa = ?, age = ? WHERE id = ?";
  db.query(sql, [name, gpa, age, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Student not found" });

    res.json({ id, name, gpa: Number(gpa), age: Number(age) });
  });
});

// ✅ DELETE student (มีข้อความตอบกลับ)
app.delete("/api/student/:id", (req, res) => {
  const id = Number(req.params.id);

  db.query("DELETE FROM students WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "User is already deleted or does not exist",
      });
    }

    res.status(200).json({
      message: "User is already deleted",
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
