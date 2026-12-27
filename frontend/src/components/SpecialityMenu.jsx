import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { specialityData } from '../assets/assets'

const deptStyles = [
  { num: '01', bg: '#EEF5F1', ring: '#2F7A5E', note: 'Primary checkups & everyday health' },
  { num: '02', bg: '#F9EEF2', ring: '#8C4B68', note: 'Women’s health & prenatal guidance' },
  { num: '03', bg: '#FCF4E6', ring: '#C9821E', note: 'Skin, hair & diagnostic care' },
  { num: '04', bg: '#EDF4F8', ring: '#2E6F95', note: 'Infants, children & adolescent care' },
  { num: '05', bg: '#F5EFEA', ring: '#7D5A50', note: 'Brain, spine & nerve consultations' },
  { num: '06', bg: '#F0F5EE', ring: '#4A7C59', note: 'Digestive health & nutrition plans' },
  { num: '07', bg: '#FCEEEB', ring: '#E05A47', note: 'Heart rhythm, prevention & care' },
]

const SpecialityMenu = () => {
  return (
    <section id="speciality" className="bg-white py-20 sm:py-24 border-b border-[#E4DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Asymmetric Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E4DDD0]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E05A47] font-medium mb-3">
              01 — Clinical Directory
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#162421] leading-[1.08]">
              Seven specialities,<br />
              <em className="italic text-[#0F4C45]">one calm directory.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-[15px] text-[#52645F] leading-relaxed">
            Choose the department that fits your needs to see verified doctors and real-time open consultation hours.
          </p>
        </div>

        {/* Swiss Editorial Index Grid — crisp hairlines, numbered rows, organic tinted circles */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E4DDD0] border border-[#E4DDD0] rounded-3xl overflow-hidden">
          {specialityData.map((item, idx) => {
            const st = deptStyles[idx % deptStyles.length]
            return (
              <motion.div
                key={item.speciality}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to={`/doctors/${item.speciality}`}
                  onClick={() => window.scrollTo(0, 0)}
                  className="group flex flex-col justify-between h-full bg-white hover:bg-[#FBF8F3] p-6 sm:p-7 transition-colors duration-200"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs font-medium text-[#52645F] tabular-nums">
                      {st.num}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#A3ADA9] group-hover:text-[#E05A47] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center p-2.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundColor: st.bg, boxShadow: `inset 0 0 0 1px ${st.ring}33` }}
                    >
                      <img src={item.image} alt={item.speciality} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h3 className="font-editorial text-lg font-medium text-[#162421] group-hover:text-[#0F4C45] transition-colors leading-tight">
                        {item.speciality}
                      </h3>
                      <p className="text-xs text-[#52645F] mt-1 leading-snug">{st.note}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}

          {/* 8th tile: direct link to All Doctors */}
          <Link
            to="/doctors"
            onClick={() => window.scrollTo(0, 0)}
            className="group flex flex-col justify-between bg-[#0F4C45] hover:bg-[#0B3934] text-[#FBF8F3] p-6 sm:p-7 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#F29C8F]">ALL</span>
              <ArrowUpRight className="w-5 h-5 text-[#F29C8F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="mt-10">
              <p className="font-editorial italic text-2xl leading-snug">
                View every specialist
              </p>
              <p className="text-xs text-[#CBE0DA] mt-1.5">
                Compare experience, fees &amp; live availability.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default SpecialityMenu
