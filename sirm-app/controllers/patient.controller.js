import Patient from '../models/patient.model.js';
import User from '../models/user.model.js';
import { sequelize } from '../config/database.js';

// Get all patients
export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email']
        }
      ]
    });
    
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get patient by ID
export const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const patient = await Patient.findByPk(id, {
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email']
        }
      ]
    });
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    
    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new patient
export const createPatient = async (req, res) => {
  const transaction = await sequelize.transaction();
  
  try {
    const {
      name,
      age,
      gender,
      idNumber,
      phone,
      address,
      insuranceProvider,
      insuranceNumber,
      status,
      medicalHistory,
      allergies,
      bloodType,
      email,
      password
    } = req.body;
    
    // Generate patient ID
    const patientCount = await Patient.count();
    const patientId = `P${String(patientCount + 1).padStart(3, '0')}`;
    
    let userId = null;
    
    // If email and password are provided, create a user account for the patient
    if (email && password) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        await transaction.rollback();
        return res.status(400).json({ message: 'Email already in use' });
      }
      
      const user = await User.create({
        name,
        email,
        password,
        role: 'patient'
      }, { transaction });
      
      userId = user.id;
    }
    
    // Create patient
    const patient = await Patient.create({
      patientId,
      name,
      age,
      gender,
      idNumber,
      phone,
      address,
      insuranceProvider,
      insuranceNumber,
      status: status || 'Active',
      medicalHistory,
      allergies,
      bloodType,
      userId
    }, { transaction });
    
    await transaction.commit();
    
    res.status(201).json({
      message: 'Patient created successfully',
      patient
    });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ message: error.message });
  }
};

// Update patient
export const updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      age,
      gender,
      phone,
      address,
      insuranceProvider,
      insuranceNumber,
      status,
      medicalHistory,
      allergies,
      bloodType
    } = req.body;
    
    const patient = await Patient.findByPk(id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    
    // Update patient
    await patient.update({
      name,
      age,
      gender,
      phone,
      address,
      insuranceProvider,
      insuranceNumber,
      status,
      medicalHistory,
      allergies,
      bloodType
    });
    
    res.status(200).json({
      message: 'Patient updated successfully',
      patient
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete patient
export const deletePatient = async (req, res) => {
  const transaction = await sequelize.transaction();
  
  try {
    const { id } = req.params;
    
    const patient = await Patient.findByPk(id);
    if (!patient) {
      await transaction.rollback();
      return res.status(404).json({ message: 'Patient not found' });
    }
    
    // If patient has a user account, deactivate it instead of deleting
    if (patient.userId) {
      const user = await User.findByPk(patient.userId);
      if (user) {
        await user.update({ active: false }, { transaction });
      }
    }
    
    // Update patient status to Inactive
    await patient.update({ status: 'Inactive' }, { transaction });
    
    await transaction.commit();
    
    res.status(200).json({ message: 'Patient deactivated successfully' });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ message: error.message });
  }
};
