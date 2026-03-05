import express from "express";
import{
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../controller/studentController.js";

const router = express.Router();
router.post("/students", addStudent);
router.get("/students", getAllStudents);
router.get("/students/:id", getStudentById);
router.put("/students/:id", updateStudent);
router.delete("/students/:id", deleteStudent);

export default router;