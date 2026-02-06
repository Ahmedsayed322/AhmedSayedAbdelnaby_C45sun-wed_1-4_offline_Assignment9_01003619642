import mongoose from 'mongoose';
import { MONGO_CONNECTION } from '../config/index.js';
const startConnection = async () => {
  await mongoose
    .connect(MONGO_CONNECTION + 'mongooseAssignment')
    .then(() => {
      console.log('database connected successfully🚀🚀🚀🚀');
    })
    .catch((e) => {
      console.log(' failed to connect db 😷😷😷😷', e);
    });
};
export default startConnection;
