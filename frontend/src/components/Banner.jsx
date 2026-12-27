import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { assets } from '../assets/assets'
import Grainient from './reactbits/Grainient'

const Banner = () => {
  const navigate = useNavigate()

  return (
    <section className="bg-[#FBF8F3] py-20 sm:py-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-[#0F4C45]/15 shadow-[0_32px_70px_-28px_rgba(15,76,69,0.45)]">
          {/* React Bits textured organic Grainient background — warm pine, eucalyptus, terracotta, marigold */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <Grainient
              colors={['#0F4C45', '#1C6B60', '#C95642', '#E09F3E']}
              speed={0.55}
              grainAmount={0.075}
              softness={1.15}
              silk={0.45}
              angle={125}
              interactive={true}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[#0B2E29]/25" aria-hidden="true" />

          <div className="relative z-10 grid md:grid-cols-12 items-end gap-8 px-7 sm:px-12 lg:px-16">
            <div className="md:col-span-7 py-14 sm:py-16 lg:py-20 text-[#FBF8F3]">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FCE6C9] mb-4">
                Patient Account · Free
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-medium tracking-[-0.028em] leading-[1.08]">
                A calmer way to manage <em className="italic text-[#FFD9CE]">every visit.</em>
              </h2>
              <p className="mt-5 max-w-lg text-sm sm:text-base text-[#F3EDE3]/90 leading-relaxed">
                Create your Healix profile once to track appointments, cancel or reschedule easily, and complete payments safely online.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    navigate('/login')
                    window.scrollTo(0, 0)
                  }}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#FBF8F3] hover:bg-white px-8 py-3.5 text-sm font-semibold text-[#0F4C45] shadow-lg transition-all hover:-translate-y-0.5 active:scale-95"
                >
                  <span>Create patient account</span>
                  <ArrowRight className="w-4 h-4 text-[#E05A47] transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/doctors')
                    window.scrollTo(0, 0)
                  }}
                  className="inline-flex items-center rounded-full border border-[#FBF8F3]/40 hover:bg-[#FBF8F3]/10 px-6 py-3.5 text-sm font-semibold text-[#FBF8F3] transition-colors"
                >
                  Browse doctors
                </button>
              </div>
            </div>

            <div className="hidden md:flex md:col-span-5 justify-end items-end self-end">
              <img
                src={assets.appointment_img}
                alt="Doctor welcoming a patient"
                className="w-full max-w-[350px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.28)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Banner
