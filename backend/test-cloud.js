import { v2 as cloudinary } from 'cloudinary';
import 'dotenv/config';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY
});

console.log("Configured with:");
console.log("Name:", process.env.CLOUDINARY_NAME);
console.log("Key:", process.env.CLOUDINARY_API_KEY);
console.log("Secret length:", process.env.CLOUDINARY_SECRET_KEY ? process.env.CLOUDINARY_SECRET_KEY.length : 0);

async function test() {
    try {
        const result = await cloudinary.uploader.upload('../frontend/src/assets/doc1.png', { resource_type: 'image' });
        console.log("Upload success:", result.secure_url);
    } catch (error) {
        console.log("Upload error:", error);
    }
}

test();
