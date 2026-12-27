import React, { useEffect, useRef } from 'react'
import { createTimeline, stagger, animate } from 'animejs'
import { assets } from '../assets/assets'
import DotGrid from '../components/reactbits/DotGrid'
import EditorialHighlight from '../components/EditorialHighlight'

const About = () => {
  const introImgRef = useRef(null)
  const introTextRef = useRef(null)
  const pillarsRef = useRef(null)

  useEffect(() => {
    const tl = createTimeline({ defaults: { easing: 'outExpo', duration: 600 } })
    if (introImgRef.current) {
      tl.add(introImgRef.current, { translateY: [24, 0], opacity: [0, 1] }, 80)
    }
    if (introTextRef.current) {
      tl.add(introTextRef.current.children, { translateY: [16, 0], opacity: [0, 1], delay: stagger(70) }, '-=420')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && pillarsRef.current) {
          animate(pillarsRef.current.querySelectorAll('[data-pillar]'), {
            translateY: [20, 0],
            opacity: [0, 1],
            duration: 550,
            delay: stagger(90),
            easing: 'outQuart',
          })
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (pillarsRef.current) observer.observe(pillarsRef.current)
    return () => observer.disconnect()
  }, [])

  const pillars = [
    { num: '01', title: 'Efficiency', desc: 'Streamlined appointment scheduling with live 3-second slot synchronization designed to respect your time.', bg: '#EEF5F1', border: '#CFE0D6', ink: '#0F4C45' },
    { num: '02', title: 'Convenience', desc: 'Direct access to verified specialists across 7 clinical departments with transparent fees and Razorpay checkout.', bg: '#FCEEEB', border: '#F2C9C2', ink: '#C84735' },
    { num: '03', title: 'Personalization', desc: 'Thoughtful patient profiles, clear booking history, and calm rescheduling built around your ongoing care.', bg: '#FCF4E6', border: '#EDD5A6', ink: '#9A5B09' },
  ]

  return (
    <div className="bg-[#FBF8F3]">
      {/* Architectural DotGrid Header */}
      <div className="relative bg-[#F3EDE3] border-b border-[#E4DDD0] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
          <DotGrid dotSize={3} gap={24} baseColor="#D2C8B8" activeColor="#0F4C45" proximity={110} mouseInteraction={true} clickShock={false} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E05A47] mb-4">Our Approach</p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#162421] leading-[1.06]">
            Healthcare that feels{' '}
            <EditorialHighlight color="rgba(47, 122, 94, 0.22)">
              <em className="italic text-[#0F4C45]">calm &amp; human.</em>
            </EditorialHighlight>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div ref={introImgRef} style={{ opacity: 0 }} className="md:col-span-5 relative">
            <div aria-hidden="true" className="absolute -left-4 top-6 bottom-0 right-6 rounded-t-full bg-[#DCE9E2]" />
            <img
              src={assets.about_image}
              alt="Healix physicians"
              className="relative w-full rounded-t-full rounded-b-[1.75rem] border-2 border-white shadow-xl object-cover"
            />
          </div>

          <div ref={introTextRef} className="md:col-span-7 space-y-6 text-[15px] sm:text-base leading-[1.75] text-[#52645F]">
            <p style={{ opacity: 0 }} className="font-editorial text-2xl sm:text-3xl text-[#162421] leading-snug">
              We built Healix to remove the friction, confusion, and waiting rooms from finding a doctor you trust.
            </p>
            <p style={{ opacity: 0 }}>
              Welcome to <strong className="text-[#0F4C45]">Healix</strong>, your partner in managing healthcare appointments and records clearly. We know how stressful navigating clinic calls and uncertain availability can be when you simply want to see the right specialist.
            </p>
            <p style={{ opacity: 0 }}>
              By pairing verified clinician profiles with live slot visibility and secure online checkout, every visit — from first consultation to follow-up — stays simple and transparent.
            </p>
            <div style={{ opacity: 0 }} className="border-l-2 border-[#E05A47] pl-5 py-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E05A47] mb-1">Our Vision</p>
              <p className="font-editorial italic text-xl text-[#162421]">
                Bridge the gap between patients and care providers — making timely healthcare calm and effortless to reach.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Numbered Editorial Pillars */}
        <div ref={pillarsRef} className="mt-24 pt-14 border-t border-[#E4DDD0]">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F4C45] mb-2">Why Healix</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#162421]">
              Three principles behind <em className="italic text-[#E05A47]">every booking.</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <div
                key={p.num}
                data-pillar
                style={{ opacity: 0, backgroundColor: p.bg, borderColor: p.border }}
                className="rounded-[2rem] border p-8 sm:p-9 flex flex-col justify-between"
              >
                <span className="font-editorial italic text-4xl" style={{ color: p.ink }}>{p.num}</span>
                <div className="mt-10">
                  <h3 className="font-editorial text-2xl font-medium text-[#162421]">{p.title}</h3>
                  <p className="mt-2.5 text-sm text-[#52645F] leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
