import Student from "../models/Student.js";

//  ADD STUDENT
export const addStudent = async (req, res) => {
  try {
    const { name, rollNumber, marks } = req.body;

    //  Validation
    if (!name || rollNumber === undefined || marks === undefined) {
      return res.status(400).json({ error: "All fields are required" });
    }

    //  Create
    const student = await Student.create({
      name: name.trim(),
      rollNumber: Number(rollNumber),
      marks: Number(marks),
    });

    return res.status(201).json(student);
  } catch (err) {
    // Duplicate roll number (unique)
    if (err.code === 11000) {
      return res.status(400).json({ error: "Roll number already exists" });
    }

    console.error("Error creating student:", err.message);
    return res.status(500).json({ error: "Server error", message: err.message });
  }
};

// GET ALL STUDENTS
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (err) {
    console.error("Error fetching students:", err.message);
    return res.status(500).json({ error: "Server error", message: err.message });
  }
};

// GET SINGLE STUDENT
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    return res.status(200).json(student);
  } catch (err) {
    console.error("Error fetching student:", err.message);
    return res.status(500).json({ error: "Server error", message: err.message });
  }
};

//UPDATE STUDENT
export const updateStudent = async (req, res) => {
  try {
    const { name, rollNumber, marks } = req.body;

    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      {
        name: name?.trim(),
        rollNumber: Number(rollNumber),
        marks: Number(marks),
      },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ error: "Student not found" });

    return res.status(200).json({ message: "Student updated", student: updated });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Roll number already exists" });
    }
    return res.status(500).json({ error: "Server error", message: err.message });
  }
};

// DELETE STUDENT
export const deleteStudent = async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Student not found" });

    return res.status(200).json({ message: "Student deleted" });
  } catch (err) {
    return res.status(500).json({ error: "Server error", message: err.message });
  }
};