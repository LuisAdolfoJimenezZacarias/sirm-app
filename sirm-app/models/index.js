import User from './user.model.js';
import Patient from './patient.model.js';
import Referral from './referral.model.js';
import CounterReferral from './counter-referral.model.js';
import Appointment from './appointment.model.js';
import { sequelize } from '../config/database.js';

// Additional associations can be defined here if needed

const db = {
  sequelize,
  User,
  Patient,
  Referral,
  CounterReferral,
  Appointment
};

export default db;
