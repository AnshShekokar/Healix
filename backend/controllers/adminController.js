import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import userModel from "../models/userModel.js";
import { releaseBookedSlot } from "../utils/slotTime.js";

// API for adding doctor
const addDoctor = async (req, res) => {

    try {

        const { name, email, password, speciality, degree, experience, about, fees, address } = req.body;
        const imageFile = req.file

        // checking for all data to add doctor
        if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address) {
            return res.json({ success: false, message: "Missing Details" })
        }

        // validating email format
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" })
        }

        // validating strong password
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" })
        }

        // hashing doctor password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // upload image to cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" })
        const imageUrl = imageUpload.secure_url

        const doctorData = {
            name,
            email,
            image: imageUrl,
            password: hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address: JSON.parse(address),
            date: Date.now()
        }

        const newDoctor = new doctorModel(doctorData)
        await newDoctor.save()

        res.json({ success: true, message: "Doctor Added" })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API for admin login
const login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET)
            res.json({ success: true, message: "Admin logged in successfully", token })
        } else {
            res.json({ success: false, message: "Invalid credentials" })
        }

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API for listing all doctors
const listDoctors = async (req, res) => {
    try {
        const doctors = await doctorModel.find({})
        res.json({ success: true, doctors })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API for updating existing doctor details (Admin only)
const updateDoctor = async (req, res) => {
    try {
        const { docId, name, speciality, degree, experience, about } = req.body
        const imageFile = req.file

        if (!docId) {
            return res.status(400).json({ success: false, message: "Doctor ID is required" })
        }

        const existingDoctor = await doctorModel.findById(docId)
        if (!existingDoctor) {
            return res.status(404).json({ success: false, message: "Doctor not found" })
        }

        const trimmedName = typeof name === 'string' ? name.trim() : existingDoctor.name
        const trimmedSpeciality = typeof speciality === 'string' ? speciality.trim() : existingDoctor.speciality
        const trimmedDegree = typeof degree === 'string' ? degree.trim() : existingDoctor.degree
        const trimmedExperience = typeof experience === 'string' ? experience.trim() : existingDoctor.experience
        const trimmedAbout = typeof about === 'string' ? about.trim() : existingDoctor.about

        if (!trimmedName || !trimmedSpeciality || !trimmedDegree || !trimmedExperience || !trimmedAbout) {
            return res.json({ success: false, message: "Please fill in all doctor profile fields" })
        }

        const updatePayload = {
            name: trimmedName,
            speciality: trimmedSpeciality,
            degree: trimmedDegree,
            experience: trimmedExperience,
            about: trimmedAbout,
        }

        if (imageFile) {
            const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" })
            updatePayload.image = imageUpload.secure_url
        }

        const updatedDoctor = await doctorModel.findByIdAndUpdate(docId, updatePayload, { new: true }).select('-password')

        res.json({ success: true, message: "Doctor updated successfully", doctor: updatedDoctor })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API for removing doctor
const removeDoctor = async (req, res) => {
    try {
        await doctorModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Doctor removed" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to change doctor availability
const changeAvailability = async (req, res) => {
    try {
        const { docId } = req.body
        const docData = await doctorModel.findById(docId)
        await doctorModel.findByIdAndUpdate(docId, { available: !docData.available })
        res.json({ success: true, message: 'Availability Changed' })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}


// API to get all appointments list
const appointmentsAdmin = async (req, res) => {
    try {

        const appointments = await appointmentModel.find({})
        res.json({ success: true, appointments })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API for appointment cancellation
const appointmentCancel = async (req, res) => {
    try {

        const { appointmentId } = req.body

        const appointmentData = await appointmentModel.findById(appointmentId)

        await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })

        // releasing doctor slot
        const { docId, slotDate, slotTime } = appointmentData
        await releaseBookedSlot(doctorModel, docId, slotDate, slotTime)

        res.json({ success: true, message: 'Appointment Cancelled' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API to get dashboard data for admin panel
const adminDashboard = async (req, res) => {
    try {

        const doctors = await doctorModel.find({})
        const users = await userModel.find({})
        const appointments = await appointmentModel.find({})

        const dashData = {
            doctors: doctors.length,
            appointments: appointments.length,
            patients: users.length,
            latestAppointments: appointments.reverse().slice(0, 5)
        }

        res.json({ success: true, dashData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export { addDoctor, updateDoctor, login, listDoctors, removeDoctor, changeAvailability, appointmentsAdmin, appointmentCancel, adminDashboard }
