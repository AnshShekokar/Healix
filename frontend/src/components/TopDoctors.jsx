import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {
    const navigate = useNavigate()
    const { doctors, doctorsLoading, slowLoading, doctorsError, getDoctorsData } = useContext(AppContext)

    return (
        <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
            <h1 className='text-3xl font-medium'>Top Doctors</h1>
            <p className='sm:w-1/3 text-center text-sm'>Browse through our extensive list of trusted doctors</p>
            <div className='w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-5 gap-y-6 sm:px-0'>
                {doctorsLoading ? (
                    <div className='col-span-full text-center py-10 text-gray-500 text-sm'>
                        {slowLoading ? 'Loading doctors... (waking up backend server, this can take up to a minute)' : 'Loading doctors...'}
                    </div>
                ) : doctorsError ? (
                    <div className='col-span-full flex flex-col items-center gap-3 py-10 text-center'>
                        <p className='text-red-500 text-sm'>Unable to load doctors ({doctorsError}).</p>
                        <button onClick={getDoctorsData} className='px-5 py-2 text-sm border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-colors cursor-pointer'>
                            Retry
                        </button>
                    </div>
                ) : (
                    doctors.slice(0, 10).map((item, index) => (
                        <div
                            onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0) }}
                            style={{ animationDelay: `${Math.min(index * 20, 140)}ms` }}
                            className='group border border-blue-200 rounded-xl overflow-hidden cursor-pointer bg-white animate-card-enter transition-all duration-200 ease-out hover:-translate-y-2 hover:shadow-lg hover:border-[#5f6fff]/60 active:scale-[0.98]'
                            key={item._id}
                        >
                            <div className='bg-blue-50 overflow-hidden'>
                                <img className='w-full transition-transform duration-200 ease-out group-hover:scale-[1.04]' src={item.image} alt={item.name} />
                            </div>
                            <div className='p-4'>
                                <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-green-500' : 'text-gray-500'}`}>
                                    <p className={`w-2 h-2 ${item.available ? 'bg-green-500' : 'bg-gray-500'} rounded-full`}></p>
                                    <p>{item.available ? 'Available' : 'Not Available'}</p>
                                </div>
                                <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                                <p className='text-gray-600 text-sm'>{item.speciality}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
            <button
                onClick={() => { navigate('/doctors'); window.scrollTo(0, 0) }}
                className='bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10 shadow-sm cursor-pointer transition-all duration-200 ease-out hover:scale-105 hover:bg-[#e0ebff] hover:shadow-md active:scale-95'
            >
                more
            </button>
        </div>
    )
}

export default TopDoctors
