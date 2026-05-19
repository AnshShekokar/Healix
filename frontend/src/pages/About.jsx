import React, { useEffect, useRef } from 'react'
import { assets } from '../assets/assets'
import { animate, stagger, createTimeline } from 'animejs'

const About = () => {
  const pageTitleRef = useRef(null)
  const introImgRef = useRef(null)
  const introTextRef = useRef(null)
  
  const chooseSectionRef = useRef(null)
  const chooseTitleRef = useRef(null)
  const chooseCardsRef = useRef([])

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
    .add(introImgRef.current, {
      translateX: [-50, 0],
      opacity: [0, 1]
    }, '-=700')
    .add(introTextRef.current.children, {
      translateY: [25, 0],
      opacity: [0, 1],
      delay: stagger(100)
    }, '-=800');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate(chooseTitleRef.current, {
            translateY: [30, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'outExpo'
          });

          const validCards = chooseCardsRef.current.filter(Boolean);
          animate(validCards, {
            translateY: [40, 0],
            opacity: [0, 1],
            scale: [0.95, 1],
            duration: 800,
            delay: stagger(100, { start: 200 }),
            easing: 'outExpo'
          });

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    if (chooseSectionRef.current) {
      observer.observe(chooseSectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleCardMouseEnter = (e) => {
    const card = e.currentTarget
    const bTag = card.querySelector('b')
    
    animate(card, {
      translateY: -12,
      backgroundColor: '#5f6fff',
      color: '#ffffff',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      duration: 300,
      easing: 'outQuad'
    })

    if (bTag) {
      animate(bTag, {
        color: '#ffffff',
        duration: 300,
        easing: 'outQuad'
      })
    }
  }

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget
    const bTag = card.querySelector('b')
    
    animate(card, {
      translateY: 0,
      backgroundColor: '#ffffff',
      color: '#4b5563',
      boxShadow: '0 0px 0px rgba(0, 0, 0, 0)',
      duration: 300,
      easing: 'outQuad'
    })

    if (bTag) {
      animate(bTag, {
        color: '#1f2937',
        duration: 300,
        easing: 'outQuad'
      })
    }
  }

  return (
    <div>
      <div ref={pageTitleRef} className='text-center text-2xl pt-10 text-gray-500 opacity-0'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12 overflow-hidden'>
        <img ref={introImgRef} className='w-full md:max-w-[360px] opacity-0' src={assets.about_image} alt="" />
        <div ref={introTextRef} className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p className='opacity-0'>Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently. At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.</p>
          <p className='opacity-0'>Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.</p>
          <b className='text-gray-800 opacity-0'>Our Vision</b>
          <p className='opacity-0'>Our vision at Prescripto is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.</p>
        </div>
      </div>

      <div ref={chooseSectionRef}>
        <div ref={chooseTitleRef} className='text-xl my-4 opacity-0'>
          <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
        </div>

        <div className='flex flex-col md:flex-row mb-20 overflow-hidden'>
          <div 
            ref={el => chooseCardsRef.current[0] = el} 
            onMouseEnter={handleCardMouseEnter}
            onMouseLeave={handleCardMouseLeave}
            className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] text-gray-600 bg-white cursor-pointer opacity-0'
          >
            <b className='text-gray-800'>Efficiency:</b>
            <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
          </div>
          <div 
            ref={el => chooseCardsRef.current[1] = el} 
            onMouseEnter={handleCardMouseEnter}
            onMouseLeave={handleCardMouseLeave}
            className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] text-gray-600 bg-white cursor-pointer opacity-0'
          >
            <b className='text-gray-800'>Convenience:</b>
            <p>Access to a network of trusted healthcare professionals in your area.</p>
          </div>
          <div 
            ref={el => chooseCardsRef.current[2] = el} 
            onMouseEnter={handleCardMouseEnter}
            onMouseLeave={handleCardMouseLeave}
            className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] text-gray-600 bg-white cursor-pointer opacity-0'
          >
            <b className='text-gray-800'>Personalization:</b>
            <p>Tailored recommendations and reminders to help you stay on top of your health.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About