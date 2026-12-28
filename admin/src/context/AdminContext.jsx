import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AdminContext = createContext();

const AdminContextProvider = (props) => {
    const [aToken, setAToken] = useState(localStorage.getItem('aToken') ? localStorage.getItem('aToken') : '');
    const [doctors, setDoctors] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [dashData, setDashData] = useState(false);

    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const getAllDoctors = async () => {
        try {
            const { data } = await axios.post(backendUrl + '/api/admin/all-doctors', {}, { headers: { aToken } });
            if (data.success) {
                setDoctors(data.doctors);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }

    const updateDoctor = async (formData) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/admin/update-doctor', formData, { headers: { aToken } });
            if (data.success) {
                toast.success(data.message);
                await getAllDoctors();
                return true;
            } else {
                toast.error(data.message);
                return false;
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
            return false;
        }
    }

    const changeAvailability = async (docId) => {
        const prevDoctors = doctors;
        setDoctors((prev) =>
            prev.map((doc) => (doc._id === docId ? { ...doc, available: !doc.available } : doc))
        );

        try {
            const { data } = await axios.post(backendUrl + '/api/admin/change-availability', { docId }, { headers: { aToken } });
            if (data.success) {
                toast.success(data.message, { toastId: 'availability-changed' });
                getAllDoctors();
            } else {
                setDoctors(prevDoctors);
                toast.error(data.message);
            }
        } catch (error) {
            setDoctors(prevDoctors);
            toast.error(error?.response?.data?.message || error.message);
        }
    }

    const getAllAppointments = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/admin/appointments', { headers: { aToken } });
            if (data.success) {
                setAppointments(data.appointments);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }

    const getDashData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/admin/dashboard', { headers: { aToken } });
            if (data.success) {
                setDashData(data.dashData);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }

    const cancelAppointment = async (appointmentId) => {
        const prevAppointments = appointments;
        const prevDashData = dashData;

        setAppointments((prev) =>
            prev.map((item) => (item._id === appointmentId ? { ...item, cancelled: true } : item))
        );
        setDashData((prev) =>
            prev
                ? {
                    ...prev,
                    latestAppointments: prev.latestAppointments.map((item) =>
                        item._id === appointmentId ? { ...item, cancelled: true } : item
                    ),
                }
                : prev
        );

        try {
            const { data } = await axios.post(backendUrl + '/api/admin/cancel-appointment', { appointmentId }, { headers: { aToken } });
            if (data.success) {
                toast.success(data.message);
                await Promise.all([getAllAppointments(), getDashData()]);
            } else {
                setAppointments(prevAppointments);
                setDashData(prevDashData);
                toast.error(data.message);
            }
        } catch (error) {
            setAppointments(prevAppointments);
            setDashData(prevDashData);
            toast.error(error?.response?.data?.message || error.message);
        }
    }

    const value = {
        aToken, setAToken,
        backendUrl,
        doctors, getAllDoctors,
        updateDoctor,
        changeAvailability,
        appointments, setAppointments,
        getAllAppointments,
        cancelAppointment,
        dashData, getDashData
    }

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider;
