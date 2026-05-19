import React, { useEffect, useRef } from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'
import { animate, stagger } from 'animejs'

const SpecialityMenu = () => {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const textRef = useRef(null)
  const itemsRef = useRef([])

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

          // Filter out nulls from the ref array
          const validItems = itemsRef.current.filter(Boolean)
          animate(validItems, {
            scale: [0.75, 1],
            opacity: [0, 1],
            duration: 800,
            delay: stagger(60, { start: 250 }),
            easing: 'outElastic(1, .8)'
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

  const handleMouseEnter = (e) => {
    const card = e.currentTarget
    const img = card.querySelector('img')
    
    animate(card, {
      translateY: -10,
      duration: 300,
      easing: 'outQuad'
    })
    
    animate(img, {
      scale: 1.08,
      duration: 300,
      easing: 'outQuad'
    })
  }

  const handleMouseLeave = (e) => {
    const card = e.currentTarget
    const img = card.querySelector('img')
    
    animate(card, {
      translateY: 0,
      duration: 300,
      easing: 'outQuad'
    })
    
    animate(img, {
      scale: 1,
      duration: 300,
      easing: 'outQuad'
    })
  }

  return (
    <div ref={containerRef} className='flex flex-col items-center gap-4 py-16 text-gray-800' id='speciality'>
        <h1 ref={titleRef} className='text-3xl font-medium opacity-0'>Find a Doctor by Speciality</h1>
        <p ref={textRef} className='sm:w-1/3 text-center text-sm opacity-0'>Browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
        <div className='flex sm:justify-center gap-4 pt-5 w-full overflow-scroll'>
            {specialityData.map((item,index)=>(
                <Link 
                  ref={el => itemsRef.current[index] = el}
                  onClick={()=>scrollTo(0,0)} 
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className='flex flex-col items-center text-xs cursor-pointer flex-shrink-0 opacity-0' 
                  key={index} 
                  to={`/doctors/${item.speciality}`}
                >
                    <img className='w-16 sm:w-24 mb-2' src={item.image} alt="" />
                    <p>{item.speciality}</p>
                </Link>))}
        </div>
    </div>
  )
}

export default SpecialityMenu