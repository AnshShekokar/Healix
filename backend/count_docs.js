import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({ override: true });
import doctorModel from './models/doctorModel.js';

await mongoose.connect(process.env.MONGODB_URI);
const count = await doctorModel.countDocuments();
console.log('Total doctors in DB:', count);
await mongoose.disconnect();
