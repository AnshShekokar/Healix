import React, { useContext, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { SlidersHorizontal, AlertCircle, RotateCw, SearchX } from 'lucide-react'
import { AppContext } from '../context/AppContext'
import DotGrid from '../components/reactbits/DotGrid'

const SPECIALITIES = [
  'General physician',
  'Gynecologist',
  'Dermatologist',
  'Pediatricians',
  'Neurologist',
  'Gastroenterologist',
  'Cardiologist',
]

const Doctors = () => {
  const { speciality } = useParams()
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate()
  const { doctors, doctorsLoading, slowLoading, doctorsError, getDoctorsData } = useContext(AppContext)

  const filterDoc = useMemo(() => {
    if (!speciality) return doctors
    return doctors.filter((doc) => doc.speciality === speciality)
  }, [doctors, speciality])

  return (
    <div className="bg-[#FBF8F3] min-h-[75vh]">
      {/* Architectural DotGrid Directory Masthead */}
      <div className="relative border-b border-[#E4DDD0] bg-[#F3EDE3] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
          <DotGrid
            dotSize={3}
            gap={24}
            baseColor="#D2C8B8"
            activeColor="#0F4C45"
            proximity={110}
            mouseInteraction={true}
            clickShock={false}
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E05A47] mb-3">
              Verified Roster
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#162421]">
              {speciality ? (
                <>
                  <em className="italic text-[#0F4C45]">{speciality}</em> specialists
                </>
              ) : (
                <>
                  Find the right <em className="italic text-[#0F4C45]">physician.</em>
                </>
              )}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#52645F] max-w-xl">
              Compare experience, department specialties, and reserve an open slot synced live from the clinic.
            </p>
          </div>
          {!doctorsLoading && !doctorsError && (
            <span className="self-start sm:self-auto font-mono text-xs font-medium text-[#0F4C45] bg-[#FBF8F3] border border-[#D1C7B6] rounded-full px-4 py-1.5 tabular-nums">
              {filterDoc.length} {filterDoc.length === 1 ? 'physician' : 'physicians'}
            </span>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        {/* Aceternity-style horizontal sliding layoutId department tabs (desktop) */}
        <div className="hidden md:flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#E4DDD0]">
          {[null, ...SPECIALITIES].map((item) => {
            const active = item === null ? !speciality : speciality === item
            const label = item === null ? 'All departments' : item
            return (
              <button
                key={label}
                type="button"
                onClick={() => navigate(item ? `/doctors/${item}` : '/doctors')}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active ? 'text-[#FBF8F3]' : 'text-[#52645F] hover:text-[#0F4C45] border border-[#E4DDD0] bg-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeDeptPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0F4C45]"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            )
          })}
        </div>

        {/* Mobile Filter */}
        <div className="md:hidden mb-6">
          <button
            type="button"
            onClick={() => setShowFilter((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#0F4C45] bg-white px-4 py-2 text-xs font-semibold text-[#0F4C45]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {speciality ? `Dept: ${speciality}` : 'Filter by department'}
          </button>
          {showFilter && (
            <div className="mt-3 flex flex-wrap gap-2">
              {[null, ...SPECIALITIES].map((item) => {
                const active = item === null ? !speciality : speciality === item
                return (
                  <button
                    key={item || 'all'}
                    type="button"
                    onClick={() => {
                      navigate(item ? `/doctors/${item}` : '/doctors')
                      setShowFilter(false)
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium border ${
                      active
                        ? 'bg-[#0F4C45] text-[#FBF8F3] border-[#0F4C45]'
                        : 'bg-white text-[#52645F] border-[#E4DDD0]'
                    }`}
                  >
                    {item || 'All departments'}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Physicians Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {doctorsLoading ? (
            <>
              <div className="col-span-full text-sm text-[#52645F] bg-white border border-[#E4DDD0] rounded-2xl px-4 py-3 text-center">
                {slowLoading
                  ? 'Waking up the Healix clinic server — this can take up to a minute...'
                  : 'Loading physicians...'}
              </div>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-t-[2rem] rounded-b-2xl border border-[#E4DDD0] bg-white overflow-hidden animate-pulse">
                  <div className="h-56 bg-[#EFE8DC]" />
                  <div className="p-4 space-y-2.5">
                    <div className="h-3 w-20 bg-[#E4DDD0] rounded-full" />
                    <div className="h-4 w-3/4 bg-[#EFE8DC] rounded" />
                  </div>
                </div>
              ))}
            </>
          ) : doctorsError ? (
            <div className="col-span-full rounded-3xl border border-[#E05A47]/35 bg-[#FDF2F0] p-12 flex flex-col items-center gap-3 text-center">
              <AlertCircle className="w-8 h-8 text-[#C84735]" />
              <p className="font-editorial text-xl text-[#162421]">Unable to load doctors</p>
              <p className="text-xs text-[#52645F]">{doctorsError}</p>
              <button
                onClick={() => getDoctorsData()}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#0F4C45] px-6 py-2.5 text-xs font-semibold text-[#FBF8F3]"
              >
                <RotateCw className="w-3.5 h-3.5" /> Retry
              </button>
            </div>
          ) : filterDoc.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-dashed border-[#D1C7B6] bg-white p-14 flex flex-col items-center text-center">
              <SearchX className="w-10 h-10 text-[#52645F] mb-3" />
              <p className="font-editorial text-xl text-[#162421]">No physicians listed yet</p>
              <p className="text-sm text-[#52645F] mt-1">
                {speciality ? `No specialists found under ${speciality}.` : 'Try refreshing once the server is online.'}
              </p>
              {speciality && (
                <button
                  onClick={() => navigate('/doctors')}
                  className="mt-5 rounded-full bg-[#0F4C45] px-5 py-2 text-xs font-semibold text-[#FBF8F3]"
                >
                  View all departments
                </button>
              )}
            </div>
          ) : (
            filterDoc.map((item, idx) => (
              <article
                key={item._id}
                style={{ animationDelay: `${Math.min(idx * 25, 180)}ms` }}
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
                className="hx-rise group flex flex-col rounded-t-[2rem] rounded-b-2xl border border-[#DDD4C4] bg-white overflow-hidden cursor-pointer hover:border-[#0F4C45]/50 hover:shadow-[0_20px_40px_-20px_rgba(15,76,69,0.25)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative bg-[#E4ECE7] aspect-[4/4.3] overflow-hidden">
                  <img
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    src={item.image}
                    alt={item.name}
                  />
                  <span
                    className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold bg-[#FBF8F3]/95 border ${
                      item.available ? 'border-[#2F7A5E]/30 text-[#2F7A5E]' : 'border-[#D1C7B6] text-[#52645F]'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${item.available ? 'bg-[#2F7A5E] animate-pulse' : 'bg-[#9CA6A2]'}`} />
                    {item.available ? 'Available' : 'Booked'}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-editorial text-lg font-medium text-[#162421] group-hover:text-[#0F4C45] truncate">
                      {item.name}
                    </h2>
                    <p className="text-xs text-[#52645F] mt-0.5">{item.speciality}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#EFE8DC] flex items-center justify-between text-xs">
                    <span className="font-mono text-[#52645F] tabular-nums">{item.experience || 'Specialist'}</span>
                    <span className="font-semibold text-[#E05A47]">Reserve →</span>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Doctors
