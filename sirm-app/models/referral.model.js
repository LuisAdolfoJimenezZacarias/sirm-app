import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import User from './user.model.js';
import Patient from './patient.model.js';

const Referral = sequelize.define('Referral', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  referralId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  specialty: {
    type: DataTypes.STRING,
    allowNull: false
  },
  reason: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  priority: {
    type: DataTypes.ENUM('High', 'Medium', 'Low'),
    defaultValue: 'Medium'
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Accepted', 'Rejected', 'Completed'),
    defaultValue: 'Pending'
  },
  referringFacility: {
    type: DataTypes.STRING,
    allowNull: false
  },
  referredFacility: {
    type: DataTypes.STRING,
    allowNull: false
  },
  dateCreated: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  dateCompleted: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  timestamps: true
});

// Associations
Referral.belongsTo(Patient, { foreignKey: 'patientId', as: 'patient' });
Referral.belongsTo(User, { foreignKey: 'referringDoctorId', as: 'referringDoctor' });
Referral.belongsTo(User, { foreignKey: 'referredDoctorId', as: 'referredDoctor' });

export default Referral;
