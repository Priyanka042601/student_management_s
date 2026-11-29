import express from "express";
import {createStudent, getStudents, getStudentById, updateStudent, deleteStudent} from "../controllers/studentController.js";

import { protect,
  authorizeRoles } from "../middleware/authMiddleware.js";

const router=express.Router();

router.get("/", protect, authorizeRoles("admin", "student"),
  getStudents);

router.get(
  "/:id",
  protect,
  authorizeRoles("admin", "student"),
  getStudentById
);

// Only Admin can modify
router.post("/", protect, authorizeRoles("admin"), createStudent);

router.put("/:id", protect, authorizeRoles("admin"), updateStudent);

router.delete("/:id", protect, authorizeRoles("admin"), deleteStudent);

export default router;