import React, { useEffect, useRef } from 'react'
import { animate } from 'animejs'
import { Search, CalendarCheck2, ShieldCheck } from 'lucide-react'

const steps = [
  {
    num: '01',
    title: 'Choose your specialist',
    desc: 'Filter 7 departments to review credentials, experience, clinic address, and transparent consultation fees.',
    icon: Search,
    accent: '#0F4C45',
    tint: '#FFFFFF',
  },
  {
    num: '02',
    title: 'Pick a live time slot',
    desc: 'Open slots sync automatically every 3 seconds so the appointment you pick is genuinely yours — no double-bookings.',
    icon: CalendarCheck2,
    accent: '#E05A47',
    tint: '#FFFFFF',
  },
  {
    num: '03',
    title: 'Confirm & pay securely',
    desc: 'Complete booking in seconds and settle consultation fees online with verified Razorpay checkout whenever you’re ready.',
    icon: ShieldCheck,
    accent: '#2E6F95',
    tint: '#FFFFFF',
  },
]

const HowItWorks = () => {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    const path = lineRef.current
    if (!el || !path) return

    const len = path.getTotalLength()
    path.style.strokeDasharray = `${len}`
    path.style.strokeDashoffset = `${len}`

    let done = false
    const observer = new IntersectionObserver(
      (entries) => {
        if (!done && entries.some((e) => e.isIntersecting)) {
          done = true
          animate(path, {
            strokeDashoffset: [len, 0],
            duration: 1400,
            easing: 'inOutQuart',
          })
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-[#EEF5F1] py-20 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#2F7A5E] font-medium mb-3">
            03 — How It Works
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#162421]">
            From symptom to <em className="italic text-[#0F4C45]">confirmed visit.</em>
          </h2>
        </div>

        <div className="relative">
          {/* Anime.js curved SVG connector across desktop steps */}
          <svg
            viewBox="0 0 1000 80"
            fill="none"
            className="hidden md:block absolute top-14 left-0 right-0 w-full h-20 pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={lineRef}
              d="M160 40 C 310 -10, 390 90, 500 40 C 610 -10, 690 90, 840 40"
              stroke="#0F4C45"
              strokeOpacity="0.28"
              strokeWidth="2"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 grid md:grid-cols-3 gap-7">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.num}
                  className="rounded-[2rem] border border-[#CFE0D6] bg-white/95 p-8 shadow-[0_14px_34px_-22px_rgba(15,76,69,0.22)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm"
                        style={{ backgroundColor: step.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-editorial italic text-3xl text-[#C3D3CA]">{step.num}</span>
                    </div>
                    <h3 className="font-editorial text-xl font-medium text-[#162421]">{step.title}</h3>
                    <p className="mt-2.5 text-sm text-[#52645F] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
