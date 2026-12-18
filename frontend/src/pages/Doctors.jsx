import React, { useContext, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const SPECIALITIES = [
  'General physician',
  'Gynecologist',
  'Dermatologist',
  'Pediatricians',
  'Neurologist',
  'Gastroenterologist',
  'Cardiologist',
]

const Doctors = () => {
  const { speciality } = useParams()
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate()
  const { doctors, doctorsLoading, slowLoading, doctorsError, getDoctorsData } = useContext(AppContext)

  const filterDoc = useMemo(() => {
    if (!speciality) return doctors
    return doctors.filter(doc => doc.speciality === speciality)
  }, [doctors, speciality])

  return (
    <div>
      <p className='text-gray-600'>Browse through the doctors specialist.</p>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
        <button
          type='button'
          onClick={() => setShowFilter(prev => !prev)}
          className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-primary text-white border-primary' : 'border-gray-300 text-gray-600'}`}
        >
          Filters
        </button>

        <div className={`flex-col gap-3 text-sm ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          {SPECIALITIES.map((item) => {
            const isActive = speciality === item
            return (
              <button
                key={item}
                type='button'
                onClick={() => isActive ? navigate('/doctors') : navigate(`/doctors/${item}`)}
                className={`w-[94vw] sm:w-auto text-left pl-3 py-1.5 pr-16 border rounded cursor-pointer select-none transition-all duration-150 ease-out active:scale-[0.98] ${
                  isActive
                    ? 'bg-indigo-100 text-black border-[#5f6fff] translate-x-1.5 shadow-sm font-medium'
                    : 'bg-white text-gray-600 border-gray-300 hover:translate-x-1.5 hover:bg-[#f0f4ff] hover:border-[#5f6fff] hover:text-gray-900 hover:shadow-sm'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>

        <div className='w-full grid grid-cols-auto gap-4 gap-y-6'>
          {
            doctorsLoading ? (
              <div className='col-span-full text-center py-12 text-gray-500 text-sm'>
                {slowLoading ? 'Loading doctors... (waking up backend server, this can take up to a minute)' : 'Loading doctors...'}
              </div>
            ) : doctorsError ? (
              <div className='col-span-full flex flex-col items-center gap-3 py-12 text-center'>
                <p className='text-red-500 text-sm'>Unable to load doctors ({doctorsError}).</p>
                <button onClick={getDoctorsData} className='px-5 py-2 text-sm border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-colors'>
                  Retry
                </button>
              </div>
            ) : filterDoc.length === 0 ? (
              <div className='col-span-full text-center py-12 text-gray-500 text-sm'>
                No doctors found{speciality ? ` for ${speciality}` : ''}.
              </div>
            ) : (
              filterDoc.map((item, index) => (
                <div
                  key={item._id}
                  onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0) }}
                  style={{ animationDelay: `${Math.min(index * 20, 140)}ms` }}
                  className='group border border-blue-200 rounded-xl overflow-hidden cursor-pointer bg-white animate-card-enter transition-all duration-200 ease-out hover:-translate-y-2 hover:shadow-lg hover:border-[#5f6fff]/60 active:scale-[0.98]'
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
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Doctors
