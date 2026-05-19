import React, { useEffect, useRef } from 'react'
import { assets } from '../assets/assets'
import { animate, createTimeline } from 'animejs'

const Header = () => {
    const titleRef = useRef(null)
    const infoRef = useRef(null)
    const btnRef = useRef(null)
    const arrowRef = useRef(null)
    const imgRef = useRef(null)

    useEffect(() => {
        const tl = createTimeline({
            defaults: {
                easing: 'outExpo',
                duration: 1000
            }
        });

        tl.add(titleRef.current, {
            translateY: [45, 0],
            opacity: [0, 1]
        })
        .add(infoRef.current, {
            translateY: [30, 0],
            opacity: [0, 1]
        }, '-=800')
        .add(btnRef.current, {
            translateY: [20, 0],
            opacity: [0, 1]
        }, '-=800')
        .add(imgRef.current, {
            translateX: [50, 0],
            opacity: [0, 1],
            scale: [0.95, 1]
        }, '-=1000');
    }, []);

    const handleMouseEnter = () => {
        animate(btnRef.current, {
            scale: 1.05,
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.15)',
            duration: 350,
            easing: 'outQuad'
        });
        animate(arrowRef.current, {
            translateX: 6,
            duration: 400,
            easing: 'outElastic(1, .6)'
        });
    };

    const handleMouseLeave = () => {
        animate(btnRef.current, {
            scale: 1,
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
            duration: 300,
            easing: 'outQuad'
        });
        animate(arrowRef.current, {
            translateX: 0,
            duration: 300,
            easing: 'outQuad'
        });
    };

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
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 opacity-0 shadow-sm'
                >
                    Book appointment <img ref={arrowRef} className='w-3' src={assets.arrow_icon} alt="" />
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