import React, { useContext, useEffect, useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { animate, stagger } from 'animejs'

const Doctors = () => {

  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const navigate = useNavigate()
  const { doctors, doctorsLoading, slowLoading, doctorsError, getDoctorsData } = useContext(AppContext)

  const subtitleRef = useRef(null)
  const sidebarRef = useRef(null)
  const cardsRef = useRef([])

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  // 1. Sidebar and subtitle animation on mount
  useEffect(() => {
    animate(subtitleRef.current, {
      translateY: [15, 0],
      opacity: [0, 1],
      duration: 600,
      easing: 'outExpo'
    })

    if (sidebarRef.current) {
      animate(sidebarRef.current.children, {
        translateX: [-20, 0],
        opacity: [0, 1],
        duration: 600,
        delay: stagger(50),
        easing: 'outExpo'
      })
    }
  }, [])

  // 2. Doctor cards stagger animation whenever filter list changes
  useEffect(() => {
    // Clear and filter valid refs
    const validCards = cardsRef.current.filter(Boolean)
    if (validCards.length > 0) {
      // Temporarily hide elements before animating to prevent jumpy layout frames
      validCards.forEach(card => {
        card.style.opacity = 0
      })

      animate(validCards, {
        translateY: [30, 0],
        opacity: [0, 1],
        scale: [0.97, 1],
        duration: 600,
        delay: stagger(30),
        easing: 'outExpo'
      })
    }
  }, [filterDoc])

  const handleMouseEnter = (e) => {
    const card = e.currentTarget
    const img = card.querySelector('img')
    
    animate(card, {
      translateY: -10,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      duration: 300,
      easing: 'outQuad'
    })
    
    animate(img, {
      scale: 1.03,
      duration: 300,
      easing: 'outQuad'
    })
  }

  const handleMouseLeave = (e) => {
    const card = e.currentTarget
    const img = card.querySelector('img')
    
    animate(card, {
      translateY: 0,
      boxShadow: '0 0px 0px rgba(0, 0, 0, 0)',
      duration: 300,
      easing: 'outQuad'
    })
    
    animate(img, {
      scale: 1,
      duration: 300,
      easing: 'outQuad'
    })
  }

  const handleSidebarMouseEnter = (e) => {
    const item = e.currentTarget
    const isActive = item.classList.contains('bg-indigo-100')
    
    animate(item, {
      translateX: 6,
      backgroundColor: isActive ? '#e0e7ff' : '#f0f4ff',
      borderColor: '#5f6fff',
      duration: 250,
      easing: 'outQuad'
    })
  }

  const handleSidebarMouseLeave = (e) => {
    const item = e.currentTarget
    const isActive = item.classList.contains('bg-indigo-100')
    
    animate(item, {
      translateX: 0,
      backgroundColor: isActive ? '#e0e7ff' : '#ffffff',
      borderColor: isActive ? '#5f6fff' : '#d1d5db',
      duration: 250,
      easing: 'outQuad'
    })
  }

  return (
    <div>
      <p ref={subtitleRef} className='text-gray-600 opacity-0'>Browse through the doctors specialist.</p>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
        <div ref={sidebarRef} className='flex flex-col gap-4 text-sm text-gray-600'>
          <p onMouseEnter={handleSidebarMouseEnter} onMouseLeave={handleSidebarMouseLeave} onClick={() => speciality === 'General physician' ? navigate('/doctors') : navigate('/doctors/General physician')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer opacity-0 ${speciality === 'General physician' ? 'bg-indigo-100 text-black border-[#5f6fff]' : ''}`}>General physician</p>
          <p onMouseEnter={handleSidebarMouseEnter} onMouseLeave={handleSidebarMouseLeave} onClick={() => speciality === 'Gynecologist' ? navigate('/doctors') : navigate('/doctors/Gynecologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer opacity-0 ${speciality === 'Gynecologist' ? 'bg-indigo-100 text-black border-[#5f6fff]' : ''}`}>Gynecologist</p>
          <p onMouseEnter={handleSidebarMouseEnter} onMouseLeave={handleSidebarMouseLeave} onClick={() => speciality === 'Dermatologist' ? navigate('/doctors') : navigate('/doctors/Dermatologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer opacity-0 ${speciality === 'Dermatologist' ? 'bg-indigo-100 text-black border-[#5f6fff]' : ''}`}>Dermatologist</p>
          <p onMouseEnter={handleSidebarMouseEnter} onMouseLeave={handleSidebarMouseLeave} onClick={() => speciality === 'Pediatricians' ? navigate('/doctors') : navigate('/doctors/Pediatricians')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer opacity-0 ${speciality === 'Pediatricians' ? 'bg-indigo-100 text-black border-[#5f6fff]' : ''}`}>Pediatricians</p>
          <p onMouseEnter={handleSidebarMouseEnter} onMouseLeave={handleSidebarMouseLeave} onClick={() => speciality === 'Neurologist' ? navigate('/doctors') : navigate('/doctors/Neurologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer opacity-0 ${speciality === 'Neurologist' ? 'bg-indigo-100 text-black border-[#5f6fff]' : ''}`}>Neurologist</p>
          <p onMouseEnter={handleSidebarMouseEnter} onMouseLeave={handleSidebarMouseLeave} onClick={() => speciality === 'Gastroenterologist' ? navigate('/doctors') : navigate('/doctors/Gastroenterologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer opacity-0 ${speciality === 'Gastroenterologist' ? 'bg-indigo-100 text-black border-[#5f6fff]' : ''}`}>Gastroenterologist</p>
          <p onMouseEnter={handleSidebarMouseEnter} onMouseLeave={handleSidebarMouseLeave} onClick={() => speciality === 'Cardiologist' ? navigate('/doctors') : navigate('/doctors/Cardiologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer opacity-0 ${speciality === 'Cardiologist' ? 'bg-indigo-100 text-black border-[#5f6fff]' : ''}`}>Cardiologist</p>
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
                  ref={el => cardsRef.current[index] = el}
                  onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0) }} 
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer opacity-0' 
                  key={index}
                >
                  <img className='bg-blue-50 w-full' src={item.image} alt="" />
                  <div className='p-4'>
                    <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-green-500' : 'text-gray-500'}`}>
                      <p className={`w-2 h-2 ${item.available ? 'bg-green-500' : 'bg-gray-500'} rounded-full`}></p><p>{item.available ? 'Available' : 'Not Available'}</p>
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