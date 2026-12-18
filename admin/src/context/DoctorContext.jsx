import { createContext, useState } from "react";
import axios from 'axios'
import { toast } from 'react-toastify'

export const DoctorContext = createContext();

const DoctorContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [dToken, setDToken] = useState(localStorage.getItem('dToken') ? localStorage.getItem('dToken') : '')
    const [appointments, setAppointments] = useState([])
    const [dashData, setDashData] = useState(false)
    const [profileData, setProfileData] = useState(false)

    const getAppointments = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/appointments', { headers: { dToken } })
            if (data.success) {
                setAppointments(data.appointments)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error?.response?.data?.message || error.message)
        }
    }

    const getDashData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/dashboard', { headers: { dToken } })
            if (data.success) {
                setDashData(data.dashData)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error?.response?.data?.message || error.message)
        }
    }

    /**
     * Optimistically patch an appointment in both `appointments` and `dashData`,
     * then sync with the backend and roll back on failure.
     */
    const updateAppointmentOptimistically = async (appointmentId, endpoint, patch) => {
        const prevAppointments = appointments
        const prevDashData = dashData

        setAppointments((prev) =>
            prev.map((item) => (item._id === appointmentId ? { ...item, ...patch } : item))
        )
        setDashData((prev) =>
            prev
                ? {
                    ...prev,
                    latestAppointments: prev.latestAppointments.map((item) =>
                        item._id === appointmentId ? { ...item, ...patch } : item
                    ),
                }
                : prev
        )

        try {
            const { data } = await axios.post(backendUrl + endpoint, { appointmentId }, { headers: { dToken } })
            if (data.success) {
                toast.success(data.message)
                await Promise.all([getAppointments(), getDashData()])
            } else {
                setAppointments(prevAppointments)
                setDashData(prevDashData)
                toast.error(data.message)
            }
        } catch (error) {
            setAppointments(prevAppointments)
            setDashData(prevDashData)
            console.log(error)
            toast.error(error?.response?.data?.message || error.message)
        }
    }

    const completeAppointment = (appointmentId) =>
        updateAppointmentOptimistically(appointmentId, '/api/doctor/complete-appointment', { isCompleted: true })

    const cancelAppointment = (appointmentId) =>
        updateAppointmentOptimistically(appointmentId, '/api/doctor/cancel-appointment', { cancelled: true })

    const getProfileData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/profile', { headers: { dToken } })
            if (data.success) {
                setProfileData(data.profileData)
            }
        } catch (error) {
            console.log(error)
            toast.error(error?.response?.data?.message || error.message)
        }
    }

    const value = {
        dToken, setDToken,
        backendUrl,
        appointments, setAppointments,
        getAppointments,
        completeAppointment,
        cancelAppointment,
        dashData, setDashData, getDashData,
        profileData, setProfileData, getProfileData
    }

    return (
        <DoctorContext.Provider value={value}>
            {props.children}
        </DoctorContext.Provider>
    )
}

export default DoctorContextProvider;
