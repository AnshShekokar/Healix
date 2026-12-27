import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AppContext } from '../context/AppContext'

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext)
  const navigate = useNavigate()
  const [relDoc, setRelDoc] = useState([])

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      setRelDoc(doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId))
    }
  }, [doctors, speciality, docId])

  if (relDoc.length === 0) return null

  return (
    <section className="mt-20 pt-12 border-t border-[#E4DDD0]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E05A47] mb-2">Same Department</p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#162421]">
            More <em className="italic text-[#0F4C45]">{speciality}</em> specialists
          </h2>
        </div>
        <button
          onClick={() => {
            navigate('/doctors')
            window.scrollTo(0, 0)
          }}
          className="inline-flex items-center gap-2 border-b border-[#0F4C45] pb-1 text-sm font-semibold text-[#0F4C45] hover:text-[#E05A47] hover:border-[#E05A47] transition-colors self-start"
        >
          View all doctors <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {relDoc.slice(0, 5).map((item) => (
          <article
            key={item._id}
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
            className="group flex flex-col rounded-t-[2rem] rounded-b-2xl border border-[#DDD4C4] bg-white overflow-hidden cursor-pointer hover:border-[#0F4C45]/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="relative bg-[#E4ECE7] aspect-[4/4.3] overflow-hidden">
              <img className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" src={item.image} alt={item.name} />
              <span
                className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold bg-[#FBF8F3]/95 border ${
                  item.available ? 'border-[#2F7A5E]/30 text-[#2F7A5E]' : 'border-[#D1C7B6] text-[#52645F]'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${item.available ? 'bg-[#2F7A5E]' : 'bg-[#9CA6A2]'}`} />
                {item.available ? 'Available' : 'Booked'}
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-editorial text-base font-medium text-[#162421] truncate">{item.name}</h3>
              <p className="text-xs text-[#52645F] mt-0.5">{item.speciality}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default RelatedDoctors
