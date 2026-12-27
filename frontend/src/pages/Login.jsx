import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'
import { AppContext } from '../context/AppContext'
import BrandLogo from '../components/BrandLogo'
import Grainient from '../components/reactbits/Grainient'
import CircularText from '../components/reactbits/CircularText'

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext)
  const navigate = useNavigate()

  const [state, setState] = useState('Sign Up')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(backendUrl + '/api/user/register', { name, password, email })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/user/login', { password, email })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token, navigate])

  return (
    <div className="min-h-screen bg-[#FBF8F3] grid lg:grid-cols-12">
      {/* Left Sunlit Editorial Form Panel */}
      <div className="lg:col-span-6 flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-8">
        <div className="flex items-center justify-between">
          <Link to="/">
            <BrandLogo theme="light" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52645F] hover:text-[#0F4C45] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to home
          </Link>
        </div>

        <div className="my-12 w-full max-w-[400px] mx-auto">
          {/* Animated pill switch */}
          <div className="inline-flex rounded-full bg-[#EFE8DC] p-1 mb-8">
            {['Sign Up', 'Login'].map((tab) => {
              const active = state === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setState(tab)}
                  className={`relative rounded-full px-6 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-[#FBF8F3]' : 'text-[#52645F] hover:text-[#162421]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="patientAuthTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0F4C45]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={state}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-editorial text-4xl font-medium tracking-[-0.03em] text-[#162421]">
                {state === 'Sign Up' ? (
                  <>
                    Begin your <em className="italic text-[#0F4C45]">care.</em>
                  </>
                ) : (
                  <>
                    Welcome <em className="italic text-[#0F4C45]">back.</em>
                  </>
                )}
              </h1>
              <p className="mt-2 text-sm text-[#52645F]">
                {state === 'Sign Up'
                  ? 'Create a free patient account to reserve live slots.'
                  : 'Sign in to view your upcoming consultations.'}
              </p>

              <form onSubmit={onSubmitHandler} className="mt-8 space-y-6">
                {state === 'Sign Up' && (
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645F] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      onChange={(e) => setName(e.target.value)}
                      value={name}
                      placeholder="Aarav Sharma"
                      className="w-full bg-transparent border-0 border-b border-[#C9C0B0] focus:border-[#0F4C45] rounded-none py-2.5 text-sm text-[#162421] placeholder:text-[#9DA5A2] outline-none transition-colors"
                      required
                    />
                  </div>
                )}

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645F] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-0 border-b border-[#C9C0B0] focus:border-[#0F4C45] rounded-none py-2.5 text-sm text-[#162421] placeholder:text-[#9DA5A2] outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645F] mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    placeholder="••••••••"
                    className="w-full bg-transparent border-0 border-b border-[#C9C0B0] focus:border-[#0F4C45] rounded-none py-2.5 text-sm text-[#162421] placeholder:text-[#9DA5A2] outline-none transition-colors"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="group w-full rounded-full bg-[#0F4C45] hover:bg-[#0B3934] text-[#FBF8F3] py-3.5 text-sm font-semibold shadow-lg shadow-[#0F4C45]/15 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <span>{submitting ? 'Please wait...' : state === 'Sign Up' ? 'Create Account' : 'Sign In'}</span>
                  {!submitting && <ArrowRight className="w-4 h-4 text-[#F29C8F] transition-transform group-hover:translate-x-1" />}
                </button>
              </form>

              <p className="mt-6 text-xs text-[#52645F]">
                {state === 'Sign Up' ? (
                  <>
                    Already have an account?
                    <button type="button" onClick={() => setState('Login')} className="ml-1.5 font-semibold text-[#E05A47] hover:underline">
                      Sign in
                    </button>
                  </>
                ) : (
                  <>
                    New to Healix?
                    <button type="button" onClick={() => setState('Sign Up')} className="ml-1.5 font-semibold text-[#E05A47] hover:underline">
                      Create an account
                    </button>
                  </>
                )}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="text-[11px] font-mono text-[#7C8985]">
          © {new Date().getFullYear()} Healix Patient Portal
        </p>
      </div>

      {/* Right Textured Botanical Grainient Editorial Panel */}
      <div className="hidden lg:flex lg:col-span-6 p-6">
        <div className="relative w-full h-full min-h-[600px] overflow-hidden rounded-[2.5rem] flex flex-col justify-between p-12 text-[#FBF8F3]">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <Grainient
              colors={['#0F4C45', '#1C6B60', '#C95642', '#E09F3E']}
              speed={0.5}
              grainAmount={0.08}
              softness={1.15}
              silk={0.5}
              angle={135}
              interactive={true}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[#0B2E29]/25" aria-hidden="true" />

          <div className="relative z-10 flex justify-end">
            <div className="relative w-24 h-24 rounded-full bg-[#FBF8F3]/10 border border-[#FBF8F3]/25 backdrop-blur-sm flex items-center justify-center">
              <CircularText
                text="HEALIX • PATIENT CARE • "
                spinDuration={24}
                size={84}
                fontSize={9}
                fontWeight={600}
                letterSpacing={1.5}
                color="#FBF8F3"
              />
              <ShieldCheck className="absolute w-5 h-5 text-[#FCE6C9]" />
            </div>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FCE6C9] mb-4">
              Patient Promise
            </p>
            <blockquote className="font-editorial italic text-3xl xl:text-4xl font-normal leading-[1.2] text-[#FBF8F3]">
              “Booking a specialist should feel reassuring, transparent, and effortless from the very first click.”
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-2">
              {['7 Specialities', 'Live 3s Slot Sync', 'Razorpay Verified'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#FBF8F3]/30 bg-[#FBF8F3]/10 backdrop-blur-sm px-3.5 py-1.5 text-xs font-medium text-[#FBF8F3]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
