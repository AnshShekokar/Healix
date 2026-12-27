import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, AlertCircle, RotateCw } from 'lucide-react'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {
  const navigate = useNavigate()
  const { doctors, doctorsLoading, slowLoading, doctorsError, getDoctorsData } = useContext(AppContext)

  return (
    <section className="bg-[#F3EDE3] py-20 sm:py-24 border-b border-[#E4DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F4C45] font-medium mb-3">
              02 — Curated Physicians
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#162421] leading-[1.08]">
              Doctors ready to <em className="italic text-[#E05A47]">see you.</em>
            </h2>
          </div>
          <button
            onClick={() => {
              navigate('/doctors')
              window.scrollTo(0, 0)
            }}
            className="group self-start md:self-auto inline-flex items-center gap-2 border-b border-[#0F4C45] pb-1 text-sm font-semibold text-[#0F4C45] hover:text-[#E05A47] hover:border-[#E05A47] transition-colors"
          >
            <span>Explore full roster</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {doctorsLoading ? (
            <>
              <div className="col-span-full text-sm text-[#52645F] bg-white/60 border border-[#E4DDD0] rounded-2xl px-4 py-3 text-center">
                {slowLoading
                  ? 'Waking up the Healix clinic server — free-tier startups can take up to a minute...'
                  : 'Loading verified physicians...'}
              </div>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="rounded-t-[1.75rem] rounded-b-2xl border border-[#E4DDD0] bg-[#FBF8F3] overflow-hidden animate-pulse">
                  <div className="h-56 bg-[#E9E1D4]" />
                  <div className="p-4 space-y-2.5">
                    <div className="h-3 w-20 bg-[#D6CEC0] rounded-full" />
                    <div className="h-4 w-3/4 bg-[#E4DDD0] rounded" />
                    <div className="h-3 w-1/2 bg-[#EAE3D7] rounded" />
                  </div>
                </div>
              ))}
            </>
          ) : doctorsError ? (
            <div className="col-span-full rounded-3xl border border-[#E05A47]/35 bg-[#FDF2F0] p-10 flex flex-col items-center gap-3 text-center">
              <div className="w-12 h-12 rounded-full bg-[#E05A47]/15 text-[#C84735] flex items-center justify-center">
                <AlertCircle className="w-6 h-6" />
              </div>
              <p className="font-editorial text-xl text-[#162421]">Unable to reach the clinic roster</p>
              <p className="text-xs text-[#52645F]">({doctorsError}) — try refreshing once the backend finishes waking up.</p>
              <button
                onClick={() => getDoctorsData()}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#0B3934] px-6 py-2.5 text-xs font-semibold text-[#FBF8F3] transition"
              >
                <RotateCw className="w-3.5 h-3.5" /> Try again
              </button>
            </div>
          ) : (
            doctors.slice(0, 10).map((item, index) => (
              <motion.article
                key={item._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.25), ease: [0.22, 1, 0.36, 1] }}
                onClick={() => {
                  navigate(`/appointment/${item._id}`)
                  window.scrollTo(0, 0)
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate(`/appointment/${item._id}`)
                    window.scrollTo(0, 0)
                  }
                }}
                className="group flex flex-col rounded-t-[2rem] rounded-b-2xl border border-[#DDD4C4] bg-[#FBF8F3] overflow-hidden cursor-pointer hover:border-[#0F4C45]/50 hover:shadow-[0_20px_40px_-20px_rgba(15,76,69,0.28)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative bg-[#E4ECE7] aspect-[4/4.3] overflow-hidden">
                  <img
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    src={item.image}
                    alt={item.name}
                  />
                  <span
                    className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold bg-[#FBF8F3]/95 backdrop-blur-sm border ${
                      item.available
                        ? 'border-[#2F7A5E]/30 text-[#2F7A5E]'
                        : 'border-[#D1C7B6] text-[#52645F]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        item.available ? 'bg-[#2F7A5E] animate-pulse' : 'bg-[#9CA6A2]'
                      }`}
                    />
                    {item.available ? 'Available' : 'Booked'}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-editorial text-[1.08rem] font-medium text-[#162421] group-hover:text-[#0F4C45] transition-colors truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#52645F] mt-0.5">{item.speciality}</p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#EAE3D7] flex items-center justify-between text-[11px]">
                    <span className="font-mono text-[#52645F] tabular-nums">{item.experience || 'Specialist'}</span>
                    <span className="font-semibold text-[#E05A47] group-hover:translate-x-0.5 transition-transform">
                      Reserve →
                    </span>
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default TopDoctors
