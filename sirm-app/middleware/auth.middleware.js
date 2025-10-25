import jwt from 'jsonwebtoken';
import authConfig from '../config/auth.config.js';
import User from '../models/user.model.js';

export const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(403).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, authConfig.secret);
    req.userId = decoded.id;
    
    const user = await User.findByPk(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user.role === 'admin') {
    next();
    return;
  }
  
  res.status(403).json({ message: 'Require Admin Role!' });
};

export const isDoctor = (req, res, next) => {
  if (req.user.role === 'doctor') {
    next();
    return;
  }
  
  res.status(403).json({ message: 'Require Doctor Role!' });
};

export const isDirector = (req, res, next) => {
  if (req.user.role === 'director') {
    next();
    return;
  }
  
  res.status(403).json({ message: 'Require Director Role!' });
};

export const isPatient = (req, res, next) => {
  if (req.user.role === 'patient') {
    next();
    return;
  }
  
  res.status(403).json({ message: 'Require Patient Role!' });
};

export const isDoctorOrDirector = (req, res, next) => {
  if (req.user.role === 'doctor' || req.user.role === 'director') {
    next();
    return;
  }
  
  res.status(403).json({ message: 'Require Doctor or Director Role!' });
};
