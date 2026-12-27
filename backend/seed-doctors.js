import dotenv from 'dotenv';
dotenv.config();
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
    { name: 'Dr. Richard James', image: 'doc1.png', speciality: 'General physician', degree: 'MBBS', experience: '4 Years', about: 'Dr. Richard James is dedicated to comprehensive primary care, focusing on preventive checkups, early diagnosis, and personalized long-term health plans for adults and families.', fees: 50, address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Emily Larson', image: 'doc2.png', speciality: 'Gynecologist', degree: 'MBBS', experience: '3 Years', about: 'Dr. Emily Larson provides compassionate women\'s healthcare, specializing in routine gynecological screenings, reproductive wellness, and thoughtful prenatal guidance.', fees: 60, address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Sarah Patel', image: 'doc3.png', speciality: 'Dermatologist', degree: 'MBBS', experience: '1 Years', about: 'Dr. Sarah Patel focuses on clinical and preventive dermatology, helping patients manage acne, eczema, allergies, and everyday skin and hair health with evidence-based care.', fees: 30, address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Christopher Lee', image: 'doc4.png', speciality: 'Pediatricians', degree: 'MBBS', experience: '2 Years', about: 'Dr. Christopher Lee offers gentle, family-centered pediatric care, supporting infants, children, and adolescents through wellness visits, immunizations, and early development milestones.', fees: 40, address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Jennifer Garcia', image: 'doc5.png', speciality: 'Neurologist', degree: 'MBBS', experience: '4 Years', about: 'Dr. Jennifer Garcia specializes in diagnosing and managing neurological conditions including migraines, nerve disorders, sleep disturbances, and movement-related symptoms.', fees: 50, address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Andrew Williams', image: 'doc6.png', speciality: 'Gastroenterologist', degree: 'MBBS', experience: '4 Years', about: 'Dr. Andrew Williams delivers focused digestive and liver care, evaluating acid reflux, IBS, nutritional concerns, and preventive gastrointestinal screenings with clarity and empathy.', fees: 50, address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Christopher Davis', image: 'doc7.png', speciality: 'General physician', degree: 'MBBS', experience: '4 Years', about: 'Dr. Christopher Davis brings a thorough, patient-first approach to general medicine, emphasizing routine health screenings, chronic condition management, and practical preventive care.', fees: 50, address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Timothy White', image: 'doc8.png', speciality: 'Gynecologist', degree: 'MBBS', experience: '3 Years', about: 'Dr. Timothy White supports patients across all stages of gynecological health, offering clear counseling on menstrual health, fertility concerns, and routine preventive examinations.', fees: 60, address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Ava Mitchell', image: 'doc9.png', speciality: 'Dermatologist', degree: 'MBBS', experience: '1 Years', about: 'Dr. Ava Mitchell delivers thoughtful dermatological evaluations covering common skin conditions, scalp concerns, sun-damage prevention, and tailored daily skincare regimens.', fees: 30, address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Jeffrey King', image: 'doc10.png', speciality: 'Pediatricians', degree: 'MBBS', experience: '2 Years', about: 'Dr. Jeffrey King partners closely with parents to keep children thriving, addressing seasonal illnesses, growth tracking, vaccinations, and pediatric preventive medicine.', fees: 40, address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Zoe Kelly', image: 'doc11.png', speciality: 'Neurologist', degree: 'MBBS', experience: '4 Years', about: 'Dr. Zoe Kelly combines attentive listening with structured neurological assessment to help patients navigate chronic headaches, dizziness, memory concerns, and neuropathy.', fees: 50, address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Patrick Harris', image: 'doc12.png', speciality: 'Gastroenterologist', degree: 'MBBS', experience: '4 Years', about: 'Dr. Patrick Harris treats a wide spectrum of gastrointestinal concerns, prioritizing accurate diagnosis, digestive wellness, and sustainable lifestyle and dietary guidance.', fees: 50, address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Chloe Evans', image: 'doc13.png', speciality: 'General physician', degree: 'MBBS', experience: '4 Years', about: 'Dr. Chloe Evans provides approachable primary care centered on early detection, acute illness management, and collaborative health planning tailored to each patient\'s lifestyle.', fees: 50, address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Ryan Martinez', image: 'doc14.png', speciality: 'Gynecologist', degree: 'MBBS', experience: '3 Years', about: 'Dr. Ryan Martinez is committed to respectful, evidence-based gynecological care, guiding patients through annual wellness checks, hormonal balance, and reproductive health questions.', fees: 60, address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
    { name: 'Dr. Amelia Hill', image: 'doc15.png', speciality: 'Dermatologist', degree: 'MBBS', experience: '1 Years', about: 'Dr. Amelia Hill helps patients achieve healthy, resilient skin through careful diagnosis of rashes, acne, and sensitivity issues paired with clear, practical treatment plans.', fees: 30, address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' } },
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
            const email = `${doc.name.toLowerCase().replace(/[^a-z]/g, '')}@healix.com`;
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
                fees: Math.round(doc.fees * 33.3),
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
