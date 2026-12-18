import React, { useEffect, useRef } from 'react'
import { assets } from '../assets/assets'
import { createTimeline, stagger } from 'animejs'

const Contact = () => {
  const pageTitleRef = useRef(null)
  const imgRef = useRef(null)
  const infoRef = useRef(null)

  useEffect(() => {
    const tl = createTimeline({
      defaults: {
        easing: 'outExpo',
        duration: 450
      }
    });

    tl.add(pageTitleRef.current, {
      translateY: [20, 0],
      opacity: [0, 1]
    })
    .add(imgRef.current, {
      translateX: [-30, 0],
      opacity: [0, 1]
    }, '-=350')
    .add(infoRef.current.children, {
      translateY: [14, 0],
      opacity: [0, 1],
      delay: stagger(40)
    }, '-=350');
  }, []);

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
            className='border border-black px-8 py-4 text-sm opacity-0 bg-white cursor-pointer transition-all duration-200 ease-out hover:bg-black hover:text-white hover:scale-105 hover:shadow-lg active:scale-95'
          >
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  )
}

export default Contact