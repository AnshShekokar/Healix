import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import { toast } from 'react-toastify'

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currencySymbol = '₹'
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [doctors, setDoctors] = useState([])
    const [doctorsLoading, setDoctorsLoading] = useState(true)
    const [slowLoading, setSlowLoading] = useState(false)
    const [doctorsError, setDoctorsError] = useState('')
    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '')
    const [userData, setUserData] = useState(false)

    const getDoctorsData = async (silent = false) => {
        if (!silent) {
            setDoctorsLoading(true)
            setSlowLoading(false)
            setDoctorsError('')
        }
        const slowTimer = !silent ? setTimeout(() => setSlowLoading(true), 4000) : null

        try {

            const { data } = await axios.get(backendUrl + '/api/doctor/list')
            if (data.success) {
                setDoctors(data.doctors)
            } else if (!silent) {
                const msg = data.message || 'Failed to load doctors'
                setDoctorsError(msg)
                toast.error(msg)
            }

        } catch (error) {
            console.log(error)
            if (!silent) {
                const msg = error?.response?.data?.message || error.message || 'Unable to reach server'
                setDoctorsError(msg)
                toast.error(msg)
            }
        } finally {
            if (slowTimer) clearTimeout(slowTimer)
            if (!silent) {
                setSlowLoading(false)
                setDoctorsLoading(false)
            }
        }
    }

    const loadUserProfileData = async () => {
        try {

            const { data } = await axios.get(backendUrl + '/api/user/get-profile', { headers: { token } })

            if (data.success) {
                setUserData(data.userData)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        getDoctorsData()
    }, [])

    useEffect(() => {
        if (token) {
            loadUserProfileData()
        } else {
            setUserData(false)
        }
    }, [token])

    const value = {
        doctors, getDoctorsData,
        doctorsLoading, slowLoading, doctorsError,
        currencySymbol,
        backendUrl,
        token, setToken,
        userData, setUserData,
        loadUserProfileData
    }

    return (
        <AppContext.Provider value={value} >
            {props.children}
        </AppContext.Provider>
    )

}

export default AppContextProvider