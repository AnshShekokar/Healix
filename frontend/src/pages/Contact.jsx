import React, { useEffect, useRef } from 'react'
import { assets } from '../assets/assets'
import { animate, createTimeline, stagger } from 'animejs'

const Contact = () => {
  const pageTitleRef = useRef(null)
  const imgRef = useRef(null)
  const infoRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    const tl = createTimeline({
      defaults: {
        easing: 'outExpo',
        duration: 1000
      }
    });

    tl.add(pageTitleRef.current, {
      translateY: [30, 0],
      opacity: [0, 1]
    })
    .add(imgRef.current, {
      translateX: [-50, 0],
      opacity: [0, 1]
    }, '-=700')
    .add(infoRef.current.children, {
      translateY: [20, 0],
      opacity: [0, 1],
      delay: stagger(80)
    }, '-=800');
  }, []);

  const handleMouseEnter = () => {
    animate(btnRef.current, {
      scale: 1.05,
      backgroundColor: '#000000',
      color: '#ffffff',
      boxShadow: '0 10px 20px -5px rgba(0, 0, 0, 0.25)',
      duration: 300,
      easing: 'outQuad'
    })
  }

  const handleMouseLeave = () => {
    animate(btnRef.current, {
      scale: 1,
      backgroundColor: '#ffffff',
      color: '#000000',
      boxShadow: '0 0px 0px rgba(0, 0, 0, 0)',
      duration: 300,
      easing: 'outQuad'
    })
  }

  return (
    <div>
      <div ref={pageTitleRef} className='text-center text-2xl pt-10 text-gray-500 opacity-0'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm overflow-hidden'>
        <img ref={imgRef} className='w-full md:max-w-[360px] opacity-0' src={assets.contact_image} alt="" />

        <div ref={infoRef} className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-lg text-gray-600 opacity-0'>Our OFFICE</p>
          <p className='text-gray-500 opacity-0'>23, Adarsh Maullik Nagar, Sukhliya <br /> Indore, Madhya Pradesh, 452011, India</p>
          <p className='text-gray-500 opacity-0'>Tel: +91-7974506515 <br /> Email: healix@gmail.com</p>
          <p className='font-semibold text-lg text-gray-600 opacity-0'>Careers at HEALIX</p>
          <p className='text-gray-500 opacity-0'>Learn more about our teams and job openings.</p>
          <button 
            ref={btnRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className='border border-black px-8 py-4 text-sm opacity-0 bg-white'
          >
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  )
}

export default Contact