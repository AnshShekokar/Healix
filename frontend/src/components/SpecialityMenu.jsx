import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
  return (
    <div className='flex flex-col items-center gap-4 py-16 text-gray-800' id='speciality'>
      <h1 className='text-3xl font-medium'>Find a Doctor by Speciality</h1>
      <p className='sm:w-1/3 text-center text-sm'>Browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
      <div className='flex sm:justify-center gap-4 pt-5 w-full overflow-scroll'>
        {specialityData.map((item, index) => (
          <Link
            onClick={() => scrollTo(0, 0)}
            style={{ animationDelay: `${Math.min(index * 25, 150)}ms` }}
            className='group flex flex-col items-center text-xs cursor-pointer flex-shrink-0 animate-card-enter transition-transform duration-200 ease-out hover:-translate-y-2 active:scale-95'
            key={item.speciality}
            to={`/doctors/${item.speciality}`}
          >
            <img className='w-16 sm:w-24 mb-2 transition-transform duration-200 ease-out group-hover:scale-105' src={item.image} alt={item.speciality} />
            <p className='transition-colors duration-150 group-hover:text-primary'>{item.speciality}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default SpecialityMenu
