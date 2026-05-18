import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
});

const userModel = mongoose.models.user || mongoose.model('user', userSchema);

const listUsers = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`);
        const users = await userModel.find({});
        console.log("Registered Users:");
        users.forEach(user => {
            console.log(`- Name: ${user.name}, Email: ${user.email}`);
        });
        mongoose.connection.close();
    } catch (error) {
        console.error(error);
    }
};

listUsers();
