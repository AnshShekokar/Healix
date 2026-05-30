import dotenv from 'dotenv';
dotenv.config({ override: true });
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { v2 as cloudinary } from 'cloudinary';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to MongoDB
await mongoose.connect(process.env.MONGODB_URI);
console.log('Connected to MongoDB');

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY
});

// Import doctor model
import doctorModel from './models/doctorModel.js';

const doctors = [
    { name: 'Dr. Richard James', image: 'doc1.png', speciality: 'General physician', degree: 'MBBS', experience: '4 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 50, address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Emily Larson', image: 'doc2.png', speciality: 'Gynecologist', degree: 'MBBS', experience: '3 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 60, address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Sarah Patel', image: 'doc3.png', speciality: 'Dermatologist', degree: 'MBBS', experience: '1 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 30, address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Christopher Lee', image: 'doc4.png', speciality: 'Pediatricians', degree: 'MBBS', experience: '2 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 40, address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Jennifer Garcia', image: 'doc5.png', speciality: 'Neurologist', degree: 'MBBS', experience: '4 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 50, address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Andrew Williams', image: 'doc6.png', speciality: 'Gastroenterologist', degree: 'MBBS', experience: '4 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 50, address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Christopher Davis', image: 'doc7.png', speciality: 'General physician', degree: 'MBBS', experience: '4 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 50, address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Timothy White', image: 'doc8.png', speciality: 'Gynecologist', degree: 'MBBS', experience: '3 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 60, address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Ava Mitchell', image: 'doc9.png', speciality: 'Dermatologist', degree: 'MBBS', experience: '1 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 30, address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Jeffrey King', image: 'doc10.png', speciality: 'Pediatricians', degree: 'MBBS', experience: '2 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 40, address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Zoe Kelly', image: 'doc11.png', speciality: 'Neurologist', degree: 'MBBS', experience: '4 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 50, address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Patrick Harris', image: 'doc12.png', speciality: 'Gastroenterologist', degree: 'MBBS', experience: '4 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 50, address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Chloe Evans', image: 'doc13.png', speciality: 'General physician', degree: 'MBBS', experience: '4 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 50, address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Ryan Martinez', image: 'doc14.png', speciality: 'Gynecologist', degree: 'MBBS', experience: '3 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 60, address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Amelia Hill', image: 'doc15.png', speciality: 'Dermatologist', degree: 'MBBS', experience: '1 Years', about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.', fees: 30, address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
];

const seedDoctors = async () => {
    try {
        // Check how many doctors already exist
        const existingCount = await doctorModel.countDocuments();
        console.log(`Found ${existingCount} existing doctors in database`);

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        let added = 0;
        for (let i = 0; i < doctors.length; i++) {
            const doc = doctors[i];
            const imagePath = path.join(__dirname, '..', 'frontend', 'src', 'assets', doc.image);

            // Check if doctor with this email already exists
            const email = `${doc.name.toLowerCase().replace(/[^a-z]/g, '')}@prescripto.com`;
            const existing = await doctorModel.findOne({ email });
            if (existing) {
                console.log(`Skipping ${doc.name} - already exists`);
                continue;
            }

            // Upload image to Cloudinary
            console.log(`Uploading image for ${doc.name}...`);
            const imageUpload = await cloudinary.uploader.upload(imagePath, { resource_type: 'image' });
            const imageUrl = imageUpload.secure_url;

            const doctorData = {
                name: doc.name,
                email: email,
                password: hashedPassword,
                image: imageUrl,
                speciality: doc.speciality,
                degree: doc.degree,
                experience: doc.experience,
                about: doc.about,
                fees: doc.fees,
                address: doc.address,
                date: Date.now()
            };

            const newDoctor = new doctorModel(doctorData);
            await newDoctor.save();
            added++;
            console.log(`✅ Added: ${doc.name} (${i + 1}/${doctors.length})`);
        }

        console.log(`\n🎉 Done! Added ${added} new doctors. Total in DB: ${existingCount + added}`);
    } catch (error) {
        console.error('Error seeding doctors:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
    }
};

seedDoctors();
