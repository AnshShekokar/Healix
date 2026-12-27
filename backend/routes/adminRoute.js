import express from 'express';
import { addDoctor, updateDoctor, login, listDoctors, removeDoctor, changeAvailability, appointmentsAdmin, appointmentCancel, adminDashboard } from '../controllers/adminController.js';
import upload from '../middlewares/multer.js';
import authAdmin from '../middlewares/authAdmin.js';

const adminRouter = express.Router();

adminRouter.post('/login', login);
adminRouter.post('/add-doctor', authAdmin, upload.single('image'), addDoctor);
adminRouter.post('/update-doctor', authAdmin, upload.single('image'), updateDoctor);
adminRouter.post('/all-doctors', authAdmin, listDoctors);
adminRouter.post('/remove-doctor', authAdmin, removeDoctor);
adminRouter.post('/change-availability', authAdmin, changeAvailability);
adminRouter.get('/appointments', authAdmin, appointmentsAdmin);
adminRouter.post('/cancel-appointment', authAdmin, appointmentCancel);
adminRouter.get('/dashboard', authAdmin, adminDashboard);

export default adminRouter;
