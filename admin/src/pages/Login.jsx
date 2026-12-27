import { useContext, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { motion, AnimatePresence } from 'motion/react'
import { Eye, EyeOff, ArrowRight, ShieldCheck, Stethoscope } from 'lucide-react'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'
import BrandLogo from '../components/BrandLogo'
import Silk from '../components/reactbits/Silk'
import CircularText from '../components/reactbits/CircularText'

const Login = () => {
  const [state, setState] = useState('Admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const { setAToken, backendUrl } = useContext(AdminContext)
  const { setDToken } = useContext(DoctorContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      if (state === 'Admin') {
        const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
        if (data.success) {
          localStorage.setItem('aToken', data.token)
          setAToken(data.token)
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
        if (data.success) {
          localStorage.setItem('dToken', data.token)
          setDToken(data.token)
        } else {
          toast.error(data.message)
        }
      }
    } catch {
      toast.error('Something went wrong!')
    } finally {
      setSubmitting(false)
    }
  }

  const isAdmin = state === 'Admin'

  return (
    <div className="min-h-screen bg-[#F6F2EB] grid lg:grid-cols-12">
      {/* Left Deep Pine Liquid Silk Ledger Panel */}
      <div className="hidden lg:flex lg:col-span-6 p-6">
        <div className="relative w-full h-full min-h-[600px] overflow-hidden rounded-[2.5rem] bg-[#0F4C45] flex flex-col justify-between p-12 text-[#FBF8F3]">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <Silk
              speed={3.2}
              scale={1.15}
              color={isAdmin ? '#0F4C45' : '#8A3B31'}
              sheenColor={isAdmin ? '#E9A23B' : '#F6C6B8'}
              noiseIntensity={0.8}
              sheen={0.5}
              depth={0.6}
              glow={0.28}
              rotation={0.35}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082420]/70 via-transparent to-[#082420]/25" />

          <div className="relative z-10 flex items-center justify-between">
            <BrandLogo theme="dark" />
            <div className="relative size-20 rounded-full border border-[#FBF8F3]/25 bg-[#FBF8F3]/10 backdrop-blur-sm flex items-center justify-center">
              <CircularText
                text="CLINIC • LEDGER • "
                spinDuration={26}
                size={70}
                fontSize={8.5}
                fontWeight={600}
                letterSpacing={1.4}
                color="#FBF8F3"
              />
              {isAdmin ? (
                <ShieldCheck className="absolute size-4 text-[#FCE6C9]" />
              ) : (
                <Stethoscope className="absolute size-4 text-[#FCE6C9]" />
              )}
            </div>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FCE6C9] mb-4">
              {isAdmin ? 'Clinic Administration' : 'Physician Desk'}
            </p>
            <h2 className="font-editorial text-4xl xl:text-5xl font-medium leading-[1.1] tracking-[-0.025em] text-[#FBF8F3]">
              Quiet precision for{' '}
              <em className="italic text-[#FFD9CE]">
                {isAdmin ? 'clinic teams.' : 'modern care.'}
              </em>
            </h2>
            <p className="mt-5 text-sm text-[#EAF2EE]/90 leading-relaxed">
              {isAdmin
                ? 'Onboard verified specialists, monitor clinic appointments, and keep every department running seamlessly.'
                : 'Review daily patient queues, update availability and consultation fees, and track completed earnings.'}
            </p>
          </div>

          <p className="relative z-10 font-mono text-[11px] text-[#DCEAE5]/80">
            Authorized Healix staff only · © {new Date().getFullYear()}
          </p>
        </div>
      </div>

      {/* Right Warm Linen Form Column */}
      <div className="lg:col-span-6 flex flex-col justify-center items-center px-6 py-12">
        <div className="lg:hidden mb-8">
          <BrandLogo theme="light" />
        </div>

        <div className="w-full max-w-[400px]">
          {/* Animated layoutId role toggle */}
          <div className="inline-flex rounded-full bg-[#EFE8DC] p-1 mb-8">
            {['Admin', 'Doctor'].map((role) => {
              const active = state === role
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setState(role)}
                  className={`relative rounded-full px-6 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-[#FBF8F3]' : 'text-[#52645F] hover:text-[#162421]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ledgerRoleTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-full ${
                        role === 'Admin' ? 'bg-[#0F4C45]' : 'bg-[#C84735]'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{role}</span>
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
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-editorial text-4xl font-medium tracking-[-0.03em] text-[#162421]">
                {state}{' '}
                <em className={`italic ${isAdmin ? 'text-[#0F4C45]' : 'text-[#C84735]'}`}>sign in.</em>
              </h1>
              <p className="mt-2 text-sm text-[#52645F]">
                Enter your staff credentials to open the {state.toLowerCase()} console.
              </p>

              <form onSubmit={onSubmitHandler} className="mt-8 space-y-6">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645F] mb-1.5">
                    Email Address
                  </label>
                  <input
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    placeholder="you@healix.com"
                    className="w-full bg-transparent border-0 border-b border-[#C9C0B0] focus:border-[#0F4C45] rounded-none py-2.5 text-sm text-[#162421] placeholder:text-[#9DA5A2] outline-none transition-colors"
                    type="email"
                    required
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645F] mb-1.5">
                    Password
                  </label>
                  <div className="relative flex items-center border-b border-[#C9C0B0] focus-within:border-[#0F4C45] transition-colors">
                    <input
                      onChange={(e) => setPassword(e.target.value)}
                      value={password}
                      placeholder="••••••••"
                      className="flex-1 bg-transparent border-0 rounded-none py-2.5 text-sm text-[#162421] placeholder:text-[#9DA5A2] outline-none pr-8"
                      type={showPassword ? 'text' : 'password'}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="text-[#52645F] hover:text-[#162421] transition"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`group w-full rounded-full text-[#FBF8F3] py-3.5 text-sm font-semibold shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60 ${
                    isAdmin
                      ? 'bg-[#0F4C45] hover:bg-[#0B3530]'
                      : 'bg-[#C84735] hover:bg-[#AE3B2B]'
                  }`}
                >
                  <span>{submitting ? 'Signing in...' : `Open ${state} Console`}</span>
                  {!submitting && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />}
                </button>
              </form>

              <p className="mt-6 text-xs text-[#52645F]">
                {isAdmin ? (
                  <>
                    Switching to Doctor Desk?
                    <button
                      type="button"
                      onClick={() => setState('Doctor')}
                      className="ml-1.5 font-semibold text-[#C84735] hover:underline"
                    >
                      Doctor Login
                    </button>
                  </>
                ) : (
                  <>
                    Switching to Clinic Admin?
                    <button
                      type="button"
                      onClick={() => setState('Admin')}
                      className="ml-1.5 font-semibold text-[#0F4C45] hover:underline"
                    >
                      Admin Login
                    </button>
                  </>
                )}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default Login
