import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';

const testUpload = async () => {
    try {
        const formData = new FormData();
        formData.append('name', 'Dr. Test Doctor');
        formData.append('email', `test${Date.now()}@prescripto.com`);
        formData.append('password', 'password123');
        formData.append('speciality', 'General physician');
        formData.append('degree', 'MBBS');
        formData.append('experience', '4 Years');
        formData.append('about', 'Testing from the automated terminal script');
        formData.append('fees', '50');
        formData.append('address', JSON.stringify({ line1: "123 Main St", line2: "New York" }));
        
        formData.append('image', fs.createReadStream('../frontend/src/assets/doc1.png'));

        console.log('Uploading doctor and image... Please wait!');
        const res = await axios.post('http://127.0.0.1:4000/api/admin/add-doctor', formData, {
            headers: formData.getHeaders()
        });

        console.log("Response:", res.data);
    } catch (error) {
        console.log("Full Error:", error);
    }
}

testUpload();
