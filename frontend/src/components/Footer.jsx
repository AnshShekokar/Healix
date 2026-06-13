import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
          {/*----- Left Section -----*/}
          <div className='flex flex-col gap-3'>
              <img className='w-40' src={assets.logo} alt="" />
              <p className='w-full md:w-2/3 text-gray-600 leading-6'>Your health is our priority. At Healix, we bridge the gap between you and the best medical professionals. Book hassle-free appointments, access personalized care, and take control of your well-being today.</p>
          </div>
          {/*----- Center Section -----*/}
          <div>
              <p className='text-xl font-medium mb-5'>COMPANY</p>
              <ul className='flex flex-col gap-2 text-gray-600'>
                  <li>Home</li>
                  <li>About us</li>
                  <li>Contact us</li>
                  <li>Privacy policy</li>
              </ul>
          </div>
          {/*----- Right Section -----*/}
          <div>
              <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
              <ul className='flex flex-col gap-2 text-gray-600'>
                  <li>+91-7974506515</li>
                  <li>healix@gmail.com</li>
              </ul>
          </div>
      </div>
      {/*---------- Copyright Section ----------*/}
      <div>
          <hr />
          <p className='py-5 text-sm text-center'>Copyright 2026 @ Healix - All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer