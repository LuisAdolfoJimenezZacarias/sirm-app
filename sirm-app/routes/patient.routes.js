import express from 'express';
import { verifyToken, isDoctor, isAdmin, isDoctorOrDirector } from '../middleware/auth.middleware.js';
import {
  getAllPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient
} from '../controllers/patient.controller.js';

const router = express.Router();

// Get all patients
router.get('/', [verifyToken, isDoctorOrDirector], getAllPatients);

// Get patient by ID
router.get('/:id', [verifyToken, isDoctorOrDirector], getPatientById);

// Create new patient
router.post('/', [verifyToken, isDoctorOrDirector], createPatient);

// Update patient
router.put('/:id', [verifyToken, isDoctorOrDirector], updatePatient);

// Delete patient (soft delete)
router.delete('/:id', [verifyToken, isAdmin], deletePatient);

export default router;
