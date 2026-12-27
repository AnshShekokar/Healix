import React, { useContext, useState, useEffect, useRef } from 'react'
import { NavLink, useNavigate, Link } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import { animate } from 'animejs'
import { ChevronDown, Menu, X, User, CalendarCheck, LogOut, ArrowUpRight } from 'lucide-react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import BrandLogo from './BrandLogo'

const Navbar = () => {
  const navigate = useNavigate()
  const { token, setToken, userData, setUserData } = useContext(AppContext)

  const [showMenu, setShowMenu] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef(null)
  const arrowRef = useRef(null)
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  const toggleDropdown = (e) => {
    e.stopPropagation()
    setShowDropdown((prev) => !prev)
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
      animate(dropdownRef.current, { opacity: [0, 1], translateY: [-6, 0], duration: 220, easing: 'outQuart' })
      if (arrowRef.current) animate(arrowRef.current, { rotate: 180, duration: 200, easing: 'outQuart' })
    } else {
      animate(dropdownRef.current, {
        opacity: [1, 0],
        translateY: [0, -6],
        duration: 150,
        easing: 'outQuad',
        complete: () => {
          if (dropdownRef.current) {
            dropdownRef.current.style.pointerEvents = 'none'
            dropdownRef.current.style.display = 'none'
          }
        },
      })
      if (arrowRef.current) animate(arrowRef.current, { rotate: 0, duration: 200, easing: 'outQuart' })
    }
  }, [showDropdown])

  const logout = () => {
    setToken(false)
    setUserData(false)
    localStorage.removeItem('token')
    navigate('/login')
  }

  const navLinks = [
    { to: '/', label: 'Home', end: true },
    { to: '/doctors', label: 'Find Doctors' },
    { to: '/about', label: 'Our Approach' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E4DDD0] shadow-[0_2px_16px_-10px_rgba(22,36,33,0.12)]">
        {/* Thin terracotta care reading progress line */}
        <motion.div
          style={{ scaleX, transformOrigin: 'left center' }}
          className="h-[2px] w-full bg-gradient-to-r from-[#0F4C45] via-[#E05A47] to-[#E9A23B]"
          aria-hidden="true"
        />
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10 h-[72px]">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center focus:outline-none"
            aria-label="Healix home"
          >
            <BrandLogo theme="light" />
          </button>

          <ul className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#52645F]">
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `hx-nav-link py-1 transition-colors ${
                      isActive ? 'active text-[#0F4C45] font-semibold' : 'hover:text-[#0F4C45]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {token && userData ? (
              <div
                ref={containerRef}
                onClick={toggleDropdown}
                className="relative flex items-center gap-2.5 cursor-pointer select-none rounded-full border border-[#D1C7B6] bg-white pl-1.5 pr-3 py-1 hover:border-[#0F4C45] transition-colors"
              >
                <img
                  className="w-7 h-7 rounded-full object-cover"
                  src={userData.image && userData.image.startsWith('http') ? userData.image : assets.upload_area}
                  alt={userData.name || 'Patient'}
                />
                <span className="hidden sm:block text-xs font-semibold text-[#162421] max-w-[100px] truncate">
                  {userData.name?.split(' ')[0] || 'Account'}
                </span>
                <span ref={arrowRef} className="inline-flex text-[#52645F]">
                  <ChevronDown className="w-3.5 h-3.5" />
                </span>

                <div
                  ref={dropdownRef}
                  style={{ display: 'none', opacity: 0, pointerEvents: 'none' }}
                  className="absolute top-full right-0 pt-2.5 z-50"
                >
                  <div className="min-w-[210px] rounded-2xl bg-white border border-[#E4DDD0] p-2 shadow-xl text-sm font-medium text-[#162421]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate('/my-profile')
                        setShowDropdown(false)
                      }}
                      className="w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 hover:bg-[#EEF5F1] hover:text-[#0F4C45] transition-colors text-left"
                    >
                      <User className="w-4 h-4" /> My Profile
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate('/my-appointments')
                        setShowDropdown(false)
                      }}
                      className="w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 hover:bg-[#F3EDE3] hover:text-[#0F4C45] transition-colors text-left"
                    >
                      <CalendarCheck className="w-4 h-4" /> My Appointments
                    </button>
                    <div className="my-1.5 border-t border-[#E4DDD0]" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        logout()
                        setShowDropdown(false)
                      }}
                      className="w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 hover:bg-[#FDF0EE] hover:text-[#C84735] transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:inline-flex items-center px-3 py-2 text-sm font-medium text-[#162421] hover:text-[#0F4C45] transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/login"
                  className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#0F4C45] hover:bg-[#0B3934] px-5 py-2.5 text-[13px] font-semibold text-[#FBF8F3] transition-all duration-200 hover:shadow-md active:scale-95"
                >
                  <span>Book a visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F29C8F]" />
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowMenu(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex w-10 h-10 items-center justify-center rounded-full border border-[#D1C7B6] bg-white text-[#0F4C45]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[100] md:hidden bg-[#0E2E2A] text-[#FBF8F3] flex flex-col justify-between p-8 transition-all duration-300 ${
          showMenu ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between">
          <BrandLogo theme="dark" />
          <button
            type="button"
            onClick={() => setShowMenu(false)}
            aria-label="Close menu"
            className="w-10 h-10 rounded-full border border-[#FBF8F3]/25 flex items-center justify-center text-[#FBF8F3]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ul className="space-y-5">
          {navLinks.map((item, i) => (
            <li key={item.to}>
              <NavLink
                onClick={() => setShowMenu(false)}
                to={item.to}
                end={item.end}
                className="flex items-baseline gap-4 font-editorial text-4xl font-medium hover:text-[#F29C8F] transition-colors"
              >
                <span className="font-mono text-xs text-[#F29C8F]">0{i + 1}</span>
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3">
          {token && userData ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setShowMenu(false)
                  navigate('/my-appointments')
                }}
                className="w-full rounded-full bg-[#E05A47] py-3.5 text-sm font-semibold text-white"
              >
                My Appointments
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowMenu(false)
                  navigate('/my-profile')
                }}
                className="w-full rounded-full border border-[#FBF8F3]/25 py-3.5 text-sm font-semibold text-[#FBF8F3]"
              >
                My Profile
              </button>
            </>
          ) : (
            <Link
              onClick={() => setShowMenu(false)}
              to="/login"
              className="w-full text-center rounded-full bg-[#E05A47] py-3.5 text-sm font-semibold text-white"
            >
              Sign in / Book a visit
            </Link>
          )}
        </div>
      </div>
    </>
  )
}

export default Navbar
