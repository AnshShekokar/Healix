import React, { useEffect, useRef } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { animate } from 'animejs'

const Banner = () => {
    const navigate = useNavigate()
    const containerRef = useRef(null)
    const textRef = useRef(null)
    const btnRef = useRef(null)
    const imgRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate(containerRef.current, {
                        scale: [0.95, 1],
                        opacity: [0, 1],
                        duration: 1000,
                        easing: 'outExpo'
                    })

                    animate(textRef.current, {
                        translateY: [30, 0],
                        opacity: [0, 1],
                        duration: 800,
                        delay: 200,
                        easing: 'outExpo'
                    })

                    animate(btnRef.current, {
                        translateY: [20, 0],
                        opacity: [0, 1],
                        duration: 800,
                        delay: 400,
                        easing: 'outExpo'
                    })

                    animate(imgRef.current, {
                        translateY: [80, 0],
                        opacity: [0, 1],
                        duration: 1000,
                        delay: 300,
                        easing: 'outExpo'
                    })

                    observer.unobserve(entry.target)
                }
            })
        }, { threshold: 0.15 })

        if (containerRef.current) {
            observer.observe(containerRef.current)
        }

        return () => observer.disconnect()
    }, [])

    const handleMouseEnter = () => {
        animate(btnRef.current, {
            scale: 1.05,
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.15)',
            duration: 350,
            easing: 'outQuad'
        });
    };

    const handleMouseLeave = () => {
        animate(btnRef.current, {
            scale: 1,
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
            duration: 300,
            easing: 'outQuad'
        });
    };

    return (
        <div ref={containerRef} className='flex bg-primary rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10 opacity-0 overflow-hidden'>
            {/* ---------- Left Side ---------- */}
            <div className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5'>
                <div ref={textRef} className='text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white opacity-0'>
                    <p>Book Appointment</p>
                    <p className='mt-4'>With 100+ Trusted Doctors</p>
                </div>
                <button 
                    ref={btnRef} 
                    onClick={()=>{navigate('/login'); window.scrollTo(0,0)}} 
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className='bg-white text-sm sm:text-base text-gray-600 px-8 py-3 rounded-full mt-6 opacity-0 shadow-sm'
                >
                    Create Account
                </button>
            </div>

            {/* ---------- Right Side ---------- */}
            <div className='hidden md:block md:w-1/2 lg:w-[370px] relative'>
                <img ref={imgRef} className='w-full absolute bottom-0 right-0 max-w-md opacity-0' src={assets.appointment_img} alt="" />
            </div>
        </div >
    )
}

export default Banner