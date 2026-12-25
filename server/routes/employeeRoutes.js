import express from "express";

import {
  getEmployees,
  addEmployee,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All employee routes require authentication
router.use(protect);

// Get all employees
router.get("/", getEmployees);

// Add employee
router.post("/", addEmployee);

// Get employee by ID
router.get("/:id", getEmployeeById);

// Update employee
router.put("/:id", updateEmployee);

// Partial update
router.patch("/:id", updateEmployee);

// Delete employee
router.delete("/:id", deleteEmployee);

export default router;
