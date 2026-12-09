const express = require("express");
const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

let teachers = [];
let nextId = 1;

// i. CREATE - Add a new teacher
app.post("/teachers", (req, res) => {
    const { name, department, experience, email } = req.body;

    if (!name || !department || experience === undefined || !email) {
        return res.status(400).json({ error: "All fields (name, department, experience, email) are required." });
    }

    const newTeacher = { id: nextId++, name, department, experience, email };
    teachers.push(newTeacher);
    res.status(201).json({ message: "Teacher record created successfully.", data: newTeacher });
});

// i. READ ALL - Fetch all teachers
app.get("/teachers", (req, res) => {
    res.json({ message: "All teacher records retrieved.", data: teachers });
});

// i. READ ONE - Fetch teacher by ID
app.get("/teachers/:id", (req, res) => {
    const teacher = teachers.find((t) => t.id === parseInt(req.params.id));
    if (!teacher) {
        return res.status(404).json({ error: "Teacher not found." });
    }
    res.json({ message: "Teacher record found.", data: teacher });
});

// i. UPDATE - Update teacher details by ID
app.put("/teachers/:id", (req, res) => {
    const teacher = teachers.find((t) => t.id === parseInt(req.params.id));
    if (!teacher) {
        return res.status(404).json({ error: "Teacher not found." });
    }

    const { name, department, experience, email } = req.body;
    if (!name && !department && experience === undefined && !email) {
        return res.status(400).json({ error: "Provide at least one field to update." });
    }

    if (name) teacher.name = name;
    if (department) teacher.department = department;
    if (experience !== undefined) teacher.experience = experience;
    if (email) teacher.email = email;

    res.json({ message: "Teacher record updated successfully.", data: teacher });
});

// i. DELETE - Remove teacher by ID
app.delete("/teachers/:id", (req, res) => {
    const index = teachers.findIndex((t) => t.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: "Teacher not found." });
    }

    const deleted = teachers.splice(index, 1);
    res.json({ message: "Teacher record deleted successfully.", data: deleted[0] });
});

// Catch-all route for invalid endpoints
app.use((req, res) => {
    res.status(404).json({ error: "Invalid API route." });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));