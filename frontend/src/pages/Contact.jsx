import React, { useEffect, useRef } from 'react'
import { createTimeline, stagger } from 'animejs'
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import { assets } from '../assets/assets'
import EditorialHighlight from '../components/EditorialHighlight'

const Contact = () => {
  const imgRef = useRef(null)
  const infoRef = useRef(null)

  useEffect(() => {
    const tl = createTimeline({ defaults: { easing: 'outExpo', duration: 600 } })
    if (imgRef.current) tl.add(imgRef.current, { translateY: [24, 0], opacity: [0, 1] }, 80)
    if (infoRef.current) tl.add(infoRef.current.children, { translateY: [16, 0], opacity: [0, 1], delay: stagger(75) }, '-=420')
  }, [])

  return (
    <div className="bg-[#FBF8F3] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E05A47] mb-3">Contact &amp; Careers</p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#162421] leading-[1.06]">
            We&apos;re here to{' '}
            <EditorialHighlight color="rgba(233, 162, 59, 0.28)">
              <em className="italic text-[#0F4C45]">help you.</em>
            </EditorialHighlight>
          </h1>
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div ref={imgRef} style={{ opacity: 0 }} className="md:col-span-5 relative">
            <div aria-hidden="true" className="absolute -right-4 top-6 bottom-0 left-6 rounded-t-full bg-[#F3E2D8]" />
            <img
              src={assets.contact_image}
              alt="Healix clinic support"
              className="relative w-full rounded-t-full rounded-b-[1.75rem] border-2 border-white shadow-xl object-cover"
            />
          </div>

          <div ref={infoRef} className="md:col-span-7 divide-y divide-[#E4DDD0] border-y border-[#E4DDD0]">
            <div style={{ opacity: 0 }} className="py-7 flex items-start gap-5">
              <div className="w-11 h-11 rounded-full bg-[#EEF5F1] text-[#0F4C45] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52645F] mb-1">Our Office</p>
                <p className="font-editorial text-xl text-[#162421] leading-snug">
                  23, Adarsh Maullik Nagar, Sukhliya<br />
                  Indore, Madhya Pradesh, 452011, India
                </p>
              </div>
            </div>

            <div style={{ opacity: 0 }} className="py-7 flex items-start gap-5">
              <div className="w-11 h-11 rounded-full bg-[#FCEEEB] text-[#E05A47] flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52645F] mb-1">Direct Line &amp; Email</p>
                <p className="font-editorial text-xl text-[#162421] tabular-nums">+91-7974506515</p>
                <p className="text-sm text-[#52645F] mt-1 inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#0F4C45]" /> healix@gmail.com
                </p>
              </div>
            </div>

            <div style={{ opacity: 0 }} className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2F7A5E] mb-1">Careers at Healix</p>
                <p className="font-editorial text-xl text-[#162421]">Join our clinical &amp; product teams.</p>
                <p className="text-sm text-[#52645F] mt-1">Learn more about open roles and how we build calmer care.</p>
              </div>
              <button
                type="button"
                className="group self-start sm:self-auto inline-flex items-center gap-2 rounded-full bg-[#E05A47] hover:bg-[#C84735] text-white px-7 py-3 text-sm font-semibold transition-all active:scale-95 flex-shrink-0"
              >
                <span>Explore Jobs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
