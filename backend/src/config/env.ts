import dotenv from 'dotenv';

dotenv.config();

const DEFAULT_SECRET = 'super-secret-jwt-key-change-in-production';
const JWT_SECRET = process.env.JWT_SECRET || DEFAULT_SECRET;

if (process.env.NODE_ENV === 'production' && (JWT_SECRET === DEFAULT_SECRET || !JWT_SECRET)) {
  throw new Error('FATAL SECURITY ERROR: JWT_SECRET must be set to a secure, unique secret in production mode!');
}

export const ENV = {
  PORT: process.env.PORT || '5000',
  NODE_ENV: process.env.NODE_ENV || 'development',
  DATABASE_URL: process.env.DATABASE_URL || '',
  JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
};
