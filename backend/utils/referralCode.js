import { v4 as uuidv4 } from 'uuid';

export const generateReferralCode = () => {
  const randomDigits = Math.floor(10000 + Math.random() * 90000); // Generate 5 random digits
  return `SX${randomDigits}Q`;
};