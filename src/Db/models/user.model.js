import { Schema, model } from 'mongoose';
import Cryptr from 'cryptr';
import { generateHash } from '../../utils/index.js';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../../config/config.service.js';
import { decrypt, encrypt } from '../../utils/Security/encrypt.security.js';

const cryptr = new Cryptr('blackRaven');
const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      min: [18, 'age must be between 18 and 60'],
      max: [60, 'age must be between 18 and 60'],
    },
  },
  {
    strictQuery: true,
    // toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);
userSchema.methods.generateToken = function () {
  return jwt.sign({ id: this._id }, JWT_SECRET, {
    expiresIn: '1h',
  });
};
userSchema.pre('save', async function (next) {
  if (this.isModified('password') === true) {
    this.password = await generateHash(this.password);
  }
  if (this.isModified('phone') === true) {
    this.phone = encrypt(this.phone);
    const check = decrypt(this.phone);
    console.log(check);
  }
});

const USER = model('user', userSchema);
export default USER;
