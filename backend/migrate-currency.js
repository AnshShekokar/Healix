import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import doctorModel from './models/doctorModel.js';
import appointmentModel from './models/appointmentModel.js';

// Connect to MongoDB
await mongoose.connect(process.env.MONGODB_URI);
console.log('Connected to MongoDB');

try {
    // 1. Update doctors
    const doctors = await doctorModel.find({});
    let docsUpdated = 0;
    for (let doc of doctors) {
        if (doc.fees < 500) {
            const oldFee = doc.fees;
            doc.fees = Math.round(doc.fees * 33.3);
            await doc.save();
            docsUpdated++;
            console.log(`Updated doctor ${doc.name}: ${oldFee} -> ${doc.fees}`);
        }
    }
    console.log(`Updated ${docsUpdated} doctors.`);

    // 2. Update appointments
    const appointments = await appointmentModel.find({});
    let apptsUpdated = 0;
    for (let appt of appointments) {
        if (appt.amount < 500) {
            const oldAmount = appt.amount;
            appt.amount = Math.round(appt.amount * 33.3);
            await appt.save();
            apptsUpdated++;
            console.log(`Updated appointment ${appt._id} amount: ${oldAmount} -> ${appt.amount}`);
        }
    }
    console.log(`Updated ${apptsUpdated} appointments.`);

} catch (error) {
    console.error('Error migrating currency:', error);
} finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
}
