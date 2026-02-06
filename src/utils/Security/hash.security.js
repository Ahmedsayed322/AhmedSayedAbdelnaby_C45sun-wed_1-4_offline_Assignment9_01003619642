import { compare, hash } from 'bcrypt';
import { SALT_ROUND } from '../../config/index.js';

export const generateHash = async (plainText) =>
  await hash(plainText, SALT_ROUND);
export const compareHash = async (plainText, cypherText) =>
  await compare(plainText, cypherText);
