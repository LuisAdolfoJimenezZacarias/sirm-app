import Referral from '../models/referral.model.js';
import Patient from '../models/patient.model.js';
import User from '../models/user.model.js';

// Get all referrals
export const getAllReferrals = async (req, res) => {
  try {
    const referrals = await Referral.findAll({
      include: [
        {
          model: Patient,
          as: 'patient',
          attributes: ['patientId', 'name', 'age', 'gender']
        },
        {
          model: User,
          as: 'referringDoctor',
          attributes: ['name', 'specialty', 'facility']
        },
        {
          model: User,
          as: 'referredDoctor',
          attributes: ['name', 'specialty', 'facility']
        }
      ]
    });
    
    res.status(200).json(referrals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get referral by ID
export const getReferralById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const referral = await Referral.findByPk(id, {
      include: [
        {
          model: Patient,
          as: 'patient',
          attributes: ['patientId', 'name', 'age', 'gender', 'idNumber', 'phone']
        },
        {
          model: User,
          as: 'referringDoctor',
          attributes: ['name', 'specialty', 'facility']
        },
        {
          model: User,
          as: 'referredDoctor',
          attributes: ['name', 'specialty', 'facility']
        }
      ]
    });
    
    if (!referral) {
      return res.status(404).json({ message: 'Referral not found' });
    }
    
    res.status(200).json(referral);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new referral
export const createReferral = async (req, res) => {
  try {
    const {
      patientId,
      specialty,
      reason,
      priority,
      referringFacility,
      referredFacility,
      notes,
      referredDoctorId
    } = req.body;
    
    // Check if patient exists
    const patient = await Patient.findByPk(patientId);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    
    // Generate referral ID
    const referralCount = await Referral.count();
    const currentYear = new Date().getFullYear();
    const referralId = `REF-${currentYear}-${String(referralCount + 1).padStart(3, '0')}`;
    
    // Create referral
    const referral = await Referral.create({
      referralId,
      patientId,
      specialty,
      reason,
      priority: priority || 'Medium',
      status: 'Pending',
      referringDoctorId: req.userId,
      referredDoctorId: referredDoctorId || null,
      referringFacility,
      referredFacility,
      notes,
      dateCreated: new Date()
    });
    
    res.status(201).json({
      message: 'Referral created successfully',
      referral
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update referral status
export const updateReferralStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, referredDoctorId, notes } = req.body;
    
    const referral = await Referral.findByPk(id);
    if (!referral) {
      return res.status(404).json({ message: 'Referral not found' });
    }
    
    // Update referral
    const updateData = { status };
    
    if (referredDoctorId) {
      updateData.referredDoctorId = referredDoctorId;
    }
    
    if (notes) {
      updateData.notes = notes;
    }
    
    // If status is Completed, set completion date
    if (status === 'Completed') {
      updateData.dateCompleted = new Date();
    }
    
    await referral.update(updateData);
    
    res.status(200).json({
      message: 'Referral status updated successfully',
      referral
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get referrals by doctor
export const getReferralsByDoctor = async (req, res) => {
  try {
    const doctorId = req.userId;
    
    const referrals = await Referral.findAll({
      where: {
        [sequelize.Op.or]: [
          { referringDoctorId: doctorId },
          { referredDoctorId: doctorId }
        ]
      },
      include: [
        {
          model: Patient,
          as: 'patient',
          attributes: ['patientId', 'name', 'age', 'gender']
        },
        {
          model: User,
          as: 'referringDoctor',
          attributes: ['name', 'specialty', 'facility']
        },
        {
          model: User,
          as: 'referredDoctor',
          attributes: ['name', 'specialty', 'facility']
        }
      ]
    });
    
    res.status(200).json(referrals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get referrals by patient
export const getReferralsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;
    
    const referrals = await Referral.findAll({
      where: { patientId },
      include: [
        {
          model: User,
          as: 'referringDoctor',
          attributes: ['name', 'specialty', 'facility']
        },
        {
          model: User,
          as: 'referredDoctor',
          attributes: ['name', 'specialty', 'facility']
        }
      ]
    });
    
    res.status(200).json(referrals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
