import crypt from 'crypto';
import { ENCRYPT_SECRET_KEY } from '../../config/config.service.js';
const algo = 'aes-256-gcm';
const key = crypt.createHash('sha256').update(ENCRYPT_SECRET_KEY).digest();
const ivLength = 12;
export const encrypt = (plainText) => {
  const iv = crypt.randomBytes(ivLength);
  const cipher = crypt.createCipheriv(algo, key, iv);
  let encrypted = cipher.update(plainText, 'utf-8', 'hex');
  encrypted += cipher.final('hex');
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}&${tag.toString('hex')}&${encrypted}`;
};
export const decrypt = (cypherData) => {
  const [iv, tag, cypherText] = cypherData.split('&');
  const ivBuffer = Buffer.from(iv, 'hex');
  const tagBuffer = Buffer.from(tag, 'hex');
  const decipher = crypt.createDecipheriv(algo, key, ivBuffer);
  decipher.setAuthTag(tagBuffer);
  let plainText = decipher.update(cypherText, 'hex', 'utf-8');
  plainText += decipher.final('utf8');
  return plainText;
};
