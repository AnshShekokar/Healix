import React, { useEffect, useRef } from 'react'
import { assets } from '../assets/assets'
import { createTimeline } from 'animejs'

const Header = () => {
    const titleRef = useRef(null)
    const infoRef = useRef(null)
    const btnRef = useRef(null)
    const imgRef = useRef(null)

    useEffect(() => {
        const tl = createTimeline({
            defaults: {
                easing: 'outExpo',
                duration: 450
            }
        });

        tl.add(titleRef.current, {
            translateY: [25, 0],
            opacity: [0, 1]
        })
        .add(infoRef.current, {
            translateY: [18, 0],
            opacity: [0, 1]
        }, '-=350')
        .add(btnRef.current, {
            translateY: [14, 0],
            opacity: [0, 1]
        }, '-=350')
        .add(imgRef.current, {
            translateX: [30, 0],
            opacity: [0, 1],
            scale: [0.97, 1]
        }, '-=450');
    }, []);

    return (
        <div className='flex flex-col md:flex-row flex-wrap bg-primary rounded-lg px-6 md:px-10 lg:px-20 overflow-hidden'>
            {/* ------- Left Side ------- */}
            <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
                <p ref={titleRef} className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight opacity-0'>
                    Book Appointment <br /> With Trusted Doctors
                </p>
                <div ref={infoRef} className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light opacity-0'>
                    <img className='w-28' src={assets.group_profiles} alt="" />
                    <p>
                        Simply browse through our extensive list of trusted doctors, <br className='hidden sm:block' /> schedule your appointment hassle-free.
                    </p>
                </div>
                <a
                    ref={btnRef}
                    href="#speciality"
                    className='group flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 opacity-0 shadow-sm transition-all duration-200 ease-out hover:scale-105 hover:shadow-lg active:scale-95'
                >
                    Book appointment <img className='w-3 transition-transform duration-200 ease-out group-hover:translate-x-1.5' src={assets.arrow_icon} alt="" />
                </a>
            </div>
            {/*-------- Right Side -------*/}
            <div className='md:w-1/2 relative'>
                <img ref={imgRef} className='w-full md:absolute bottom-0 h-auto rounded-lg opacity-0' src={assets.header_img} alt="" />
            </div>
        </div>
    )
}

export default Header
