import React, { useContext, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { animate, stagger } from 'animejs'


const TopDoctors = () => {
    const navigate = useNavigate()
    const { doctors, doctorsLoading, slowLoading, doctorsError, getDoctorsData } = useContext(AppContext)

    const containerRef = useRef(null)
    const titleRef = useRef(null)
    const textRef = useRef(null)
    const cardsRef = useRef([])
    const buttonRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate(titleRef.current, {
                        translateY: [30, 0],
                        opacity: [0, 1],
                        duration: 800,
                        easing: 'outExpo'
                    })

                    animate(textRef.current, {
                        translateY: [20, 0],
                        opacity: [0, 1],
                        duration: 800,
                        delay: 150,
                        easing: 'outExpo'
                    })

                    const validCards = cardsRef.current.filter(Boolean)
                    animate(validCards, {
                        translateY: [40, 0],
                        opacity: [0, 1],
                        duration: 800,
                        delay: stagger(50, { start: 250 }),
                        easing: 'outExpo'
                    })

                    animate(buttonRef.current, {
                        translateY: [20, 0],
                        opacity: [0, 1],
                        duration: 800,
                        delay: 600,
                        easing: 'outExpo'
                    })

                    observer.unobserve(entry.target)
                }
            })
        }, { threshold: 0.1 })

        if (containerRef.current) {
            observer.observe(containerRef.current)
        }

        return () => observer.disconnect()
    }, [doctors])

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

    const handleBtnMouseEnter = () => {
        animate(buttonRef.current, {
            scale: 1.05,
            boxShadow: '0 10px 20px -5px rgba(0, 0, 0, 0.08), 0 8px 8px -6px rgba(0, 0, 0, 0.08)',
            backgroundColor: '#e0ebff',
            duration: 300,
            easing: 'outQuad'
        })
    }

    const handleBtnMouseLeave = () => {
        animate(buttonRef.current, {
            scale: 1,
            boxShadow: '0 0px 0px rgba(0, 0, 0, 0)',
            backgroundColor: '#eff6ff',
            duration: 300,
            easing: 'outQuad'
        })
    }

    return (
        <div ref={containerRef} className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
            <h1 ref={titleRef} className='text-3xl font-medium opacity-0'>Top Doctors</h1>
            <p ref={textRef} className='sm:w-1/3 text-center text-sm opacity-0'>Browse through our extensive list of trusted doctors</p>
            <div className='w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-5 gap-y-6 sm:px-0'>
                {doctorsLoading ? (
                    <div className='col-span-full text-center py-10 text-gray-500 text-sm'>
                        {slowLoading ? 'Loading doctors... (waking up backend server, this can take up to a minute)' : 'Loading doctors...'}
                    </div>
                ) : doctorsError ? (
                    <div className='col-span-full flex flex-col items-center gap-3 py-10 text-center'>
                        <p className='text-red-500 text-sm'>Unable to load doctors ({doctorsError}).</p>
                        <button onClick={getDoctorsData} className='px-5 py-2 text-sm border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-colors'>
                            Retry
                        </button>
                    </div>
                ) : (
                    doctors.slice(0, 10).map((item, index) => (
                        <div 
                            ref={el => cardsRef.current[index] = el}
                            onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0) }} 
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                            className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer opacity-0' 
                            key={index}
                        >
                            <img className='bg-blue-50' src={item.image} alt="" />
                            <div className='p-4'>
                                <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-green-500' : 'text-gray-500'}`}>
                                    <p className={`w-2 h-2 ${item.available ? 'bg-green-500' : 'bg-gray-500'} rounded-full`}></p><p>{item.available ? 'Available' : 'Not Available'}</p>
                                </div>
                                <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                                <p className='text-gray-600 text-sm'>{item.speciality}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
            <button 
                ref={buttonRef} 
                onClick={() => { navigate('/doctors'); window.scrollTo(0, 0) }} 
                onMouseEnter={handleBtnMouseEnter}
                onMouseLeave={handleBtnMouseLeave}
                className='bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10 opacity-0 shadow-sm'
            >
                more
            </button>
        </div>
    )
}

export default TopDoctors