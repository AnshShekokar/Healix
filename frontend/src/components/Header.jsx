import React, { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Star, Clock, ShieldCheck } from 'lucide-react'
import { assets, specialityData } from '../assets/assets'
import Waves from './reactbits/Waves'
import CircularText from './reactbits/CircularText'
import EditorialHighlight from './EditorialHighlight'
import HeartbeatLine from './HeartbeatLine'

const Header = () => {
  const navigate = useNavigate()
  const archRef = useRef(null)

  useEffect(() => {
    if (!archRef.current) return
    archRef.current.animate(
      [
        { transform: 'translateY(18px) scale(0.98)', opacity: 0 },
        { transform: 'translateY(0px) scale(1)', opacity: 1 },
      ],
      { duration: 750, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
    )
  }, [])

  return (
    <section className="relative bg-botanical-wash overflow-hidden">
      {/* Subtle organic flowing contour waves */}
      <div className="pointer-events-none absolute inset-0 opacity-65" aria-hidden="true">
        <Waves
          lineColor="#C9D6CE"
          accentColor="#E8B9AE"
          backgroundColor="transparent"
          spacing={18}
          lineWidth={1}
          amplitude={24}
          speed={0.45}
          mouseInteraction={true}
          mouseStrength={0.6}
          lightMode={true}
          opacity={0.7}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 lg:pt-16 pb-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D1C7B6] bg-white/80 backdrop-blur-sm px-4 py-1.5 text-xs font-medium text-[#0F4C45]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2F7A5E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2F7A5E]" />
              </span>
              <span>Live appointment slots · 7 specialist departments</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-editorial text-[2.8rem] sm:text-6xl xl:text-[4.35rem] font-medium tracking-[-0.032em] leading-[1.04] text-[#162421]"
            >
              Thoughtful care, booked at{' '}
              <EditorialHighlight color="rgba(224, 90, 71, 0.22)">
                <em className="italic font-normal text-[#C84735]">your rhythm.</em>
              </EditorialHighlight>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-lg text-base sm:text-[1.05rem] leading-[1.65] text-[#52645F]"
            >
              Browse verified physicians, watch real-time open slots update every 3 seconds, and confirm consultations seamlessly with secure online payment.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#speciality"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F4C45] hover:bg-[#0B3934] px-7 py-3.5 text-sm font-semibold text-[#FBF8F3] shadow-lg shadow-[#0F4C45]/15 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                <span>Book an appointment</span>
                <ArrowRight className="w-4 h-4 text-[#F29C8F] transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <Link
                to="/doctors"
                className="inline-flex items-center gap-2 rounded-full border border-[#D1C7B6] bg-white/80 hover:bg-white hover:border-[#0F4C45] px-6 py-3.5 text-sm font-semibold text-[#162421] transition-all duration-200"
              >
                Browse all doctors
              </Link>
            </motion.div>

            {/* Functional Quick Department Jump Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-9 pt-6 border-t border-[#E4DDD0]"
            >
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#52645F] mb-3">
                Jump to department
              </p>
              <div className="flex flex-wrap gap-2">
                {specialityData.slice(0, 5).map((item) => (
                  <button
                    key={item.speciality}
                    type="button"
                    onClick={() => {
                      navigate(`/doctors/${item.speciality}`)
                      window.scrollTo(0, 0)
                    }}
                    className="rounded-full border border-[#E4DDD0] bg-[#FFFFFF]/85 hover:bg-[#EEF5F1] hover:border-[#0F4C45]/40 px-3.5 py-1.5 text-xs font-medium text-[#162421] transition-colors"
                  >
                    {item.speciality}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Arch-Framed Photographic Column */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end pt-4 pb-6">
            <div ref={archRef} style={{ opacity: 0 }} className="relative w-full max-w-[440px]">
              {/* Soft terracotta offset arch behind */}
              <div
                aria-hidden="true"
                className="absolute -right-4 top-6 bottom-0 left-8 rounded-t-full bg-[#E8C5BA]/55 border border-[#E05A47]/20"
              />

              {/* Main sage arch frame with real Healix photography */}
              <div className="relative overflow-hidden rounded-t-full rounded-b-[2rem] bg-gradient-to-b from-[#0F4C45] via-[#1B655B] to-[#2F7A5E] border-2 border-[#FFFFFF] shadow-[0_32px_70px_-24px_rgba(15,76,69,0.45)] pt-10 px-4">
                <img
                  src={assets.header_img}
                  alt="Healix verified physicians team"
                  className="relative z-10 w-full h-auto object-contain block"
                />
              </div>

              {/* Rotating Aesop/Editorial Print Seal */}
              <div className="hidden sm:flex absolute -top-6 -left-6 z-20 items-center justify-center w-[112px] h-[112px] rounded-full bg-[#FBF8F3] border border-[#E4DDD0] shadow-lg">
                <CircularText
                  text="VERIFIED CARE • HEALIX • "
                  spinDuration={22}
                  onHover="pause"
                  size={96}
                  fontSize={10}
                  fontWeight={600}
                  letterSpacing={2}
                  color="#0F4C45"
                />
                <span className="absolute w-7 h-7 rounded-full bg-[#E05A47] flex items-center justify-center text-white">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>

              {/* Warm Editorial Ticket Card — bottom-left */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:flex absolute bottom-8 -left-10 z-20 items-center gap-3 rounded-2xl bg-[#FFFFFF] border border-[#E4DDD0] px-4 py-3 shadow-[0_18px_38px_-14px_rgba(22,36,33,0.18)]"
              >
                <img src={assets.group_profiles} alt="Happy patients" className="w-20" />
                <div>
                  <div className="flex items-center gap-0.5 text-[#E9A23B]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs font-semibold text-[#162421] mt-0.5 tabular-nums">4.9 · Trusted care</p>
                </div>
              </motion.div>

              {/* Warm Editorial Stamp — mid-right */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:flex absolute top-24 -right-6 z-20 items-center gap-2.5 rounded-2xl bg-[#FFF7EA] border border-[#E9A23B]/40 px-3.5 py-2.5 shadow-md"
              >
                <div className="w-8 h-8 rounded-xl bg-[#E9A23B]/20 text-[#9A5B09] flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#162421] tabular-nums leading-tight">3s live sync</p>
                  <p className="text-[10px] text-[#52645F]">Zero double-books</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Custom Anime.js ECG Heartbeat Divider */}
        <div className="mt-6">
          <HeartbeatLine color="#E05A47" trackColor="#E4DDD0" />
        </div>
      </div>
    </section>
  )
}

export default Header
