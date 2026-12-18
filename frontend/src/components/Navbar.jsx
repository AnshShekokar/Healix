import React, { useContext, useState, useEffect, useRef } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate, Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { animate } from 'animejs'

const Navbar = () => {

    const navigate = useNavigate();
    const { token, setToken, userData, setUserData } = useContext(AppContext)

    const [showMenu, setShowMenu] = useState(false)
    const [showDropdown, setShowDropdown] = useState(false)
    const dropdownRef = useRef(null)
    const arrowRef = useRef(null)
    const containerRef = useRef(null)

    const toggleDropdown = (e) => {
        e.stopPropagation()
        setShowDropdown(prev => !prev)
    }

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setShowDropdown(false)
            }
        }
        document.addEventListener('click', handleClickOutside)
        return () => document.removeEventListener('click', handleClickOutside)
    }, [])

    useEffect(() => {
        if (!dropdownRef.current) return

        if (showDropdown) {
            dropdownRef.current.style.display = 'block'
            dropdownRef.current.style.pointerEvents = 'auto'

            animate(dropdownRef.current, {
                opacity: [0, 1],
                scale: [0.95, 1],
                translateY: [-15, 0],
                duration: 350,
                easing: 'outElastic(1, .85)'
            })

            if (arrowRef.current) {
                animate(arrowRef.current, {
                    rotate: 180,
                    duration: 300,
                    easing: 'outQuad'
                })
            }
        } else {
            animate(dropdownRef.current, {
                opacity: [1, 0],
                scale: [1, 0.95],
                translateY: [0, -15],
                duration: 250,
                easing: 'outQuad',
                complete: () => {
                    if (dropdownRef.current) {
                        dropdownRef.current.style.pointerEvents = 'none'
                        dropdownRef.current.style.display = 'none'
                    }
                }
            })

            if (arrowRef.current) {
                animate(arrowRef.current, {
                    rotate: 0,
                    duration: 300,
                    easing: 'outQuad'
                })
            }
        }
    }, [showDropdown])

    const logout = () => {
        setToken(false)
        setUserData(false)
        localStorage.removeItem('token')
        navigate('/login')
    }

    const handleCreateAccountMouseEnter = (e) => {
        animate(e.currentTarget, {
            scale: 1.05,
            backgroundColor: '#4f5be6',
            boxShadow: '0 10px 15px -3px rgba(95, 111, 255, 0.4)',
            duration: 250,
            easing: 'outQuad'
        })
    }

    const handleCreateAccountMouseLeave = (e) => {
        animate(e.currentTarget, {
            scale: 1,
            backgroundColor: '#5f6fff',
            boxShadow: '0 0px 0px rgba(0, 0, 0, 0)',
            duration: 250,
            easing: 'outQuad'
        })
    }

    return (
        <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
            <img onClick={() => navigate('/')} className='w-44 cursor-pointer' src={assets.logo} alt="" />
            <ul className='hidden md:flex items-start gap-5 font-medium text-gray-800 custom-navbar'>
                <NavLink to='/' end>
                    <li className='py-1'>HOME</li>
                    <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto' />
                </NavLink>
                <NavLink to='/doctors'>
                    <li className='py-1'>ALL DOCTORS</li>
                    <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto' />
                </NavLink>
                <NavLink to='/about'>
                    <li className='py-1'>ABOUT</li>
                    <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto' />
                </NavLink>
                <NavLink to='/contact'>
                    <li className='py-1'>CONTACT</li>
                    <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto' />
                </NavLink>
            </ul>
            <div className='flex items-center gap-4'>
                {
                    token && userData
                        ? <div ref={containerRef} onClick={toggleDropdown} className='flex items-center gap-2 cursor-pointer relative select-none'>
                            <img className='w-8 h-8 rounded-full object-cover border border-gray-200 hover:border-primary transition-all duration-300' src={userData.image && userData.image.startsWith('http') ? userData.image : assets.upload_area} alt="" />
                            <img ref={arrowRef} className='w-2.5' src={assets.dropdown_icon} alt="" />
                            <div 
                                ref={dropdownRef}
                                style={{ display: 'none', opacity: 0, transform: 'translateY(-15px) scale(0.95)', pointerEvents: 'none' }}
                                className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20'
                            >
                                <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 shadow-lg border border-stone-200'>
                                    <p onClick={() => { navigate('my-profile'); setShowDropdown(false); }} className='hover:text-black cursor-pointer transition-colors duration-200'>My Profile</p>
                                    <p onClick={() => { navigate('my-appointments'); setShowDropdown(false); }} className='hover:text-black cursor-pointer transition-colors duration-200'>My Appointments</p>
                                    <p onClick={() => { logout(); setShowDropdown(false); }} className='hover:text-black cursor-pointer transition-colors duration-200'>Logout</p>
                                </div>
                            </div>
                        </div>
                        : <Link to='/login' onMouseEnter={handleCreateAccountMouseEnter} onMouseLeave={handleCreateAccountMouseLeave} className='bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block cursor-pointer'>Create account</Link>
                }
                <img onClick={() => setShowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="" />

                {/* ---- Mobile Menu ---- */}
                <div className={`${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
                    <div className='flex items-center justify-between px-5 py-6'>
                        <img className='w-36' src={assets.logo} alt="" />
                        <img className='w-7' onClick={() => setShowMenu(false)} src={assets.cross_icon} alt="" />
                    </div>
                    <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                        <NavLink onClick={() => setShowMenu(false)} to='/'><p className='px-4 py-2 rounded inline-block'>HOME</p></NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/doctors'><p className='px-4 py-2 rounded inline-block'>ALL DOCTORS</p></NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/about'><p className='px-4 py-2 rounded inline-block'>ABOUT</p></NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/contact'><p className='px-4 py-2 rounded inline-block'>CONTACT</p></NavLink>
                        {!token && <NavLink onClick={() => setShowMenu(false)} to='/login'><p className='px-4 py-2 rounded inline-block'>LOGIN / CREATE ACCOUNT</p></NavLink>}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Navbar