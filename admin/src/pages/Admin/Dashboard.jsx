import React, { useContext, useEffect } from 'react'
import { motion } from 'motion/react'
import { Stethoscope, CalendarCheck, Users, XCircle, CheckCircle2 } from 'lucide-react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData } = useContext(AdminContext)
  const { slotDateFormat } = useContext(AppContext)

  useEffect(() => {
    if (aToken) {
      getDashData()
    }
  }, [aToken])

  const kpis = dashData
    ? [
        { num: '01', label: 'Physicians', value: dashData.doctors, icon: Stethoscope, bg: '#EEF5F1', ink: '#0F4C45', border: '#CFE0D6' },
        { num: '02', label: 'Appointments', value: dashData.appointments, icon: CalendarCheck, bg: '#FCF4E6', ink: '#9A5B09', border: '#EDD5A6' },
        { num: '03', label: 'Patients', value: dashData.patients, icon: Users, bg: '#FCEEEB', ink: '#C84735', border: '#F2C9C2' },
      ]
    : []

  return (
    dashData && (
      <div className="p-5 sm:p-8 max-w-6xl space-y-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E05A47] mb-1.5">Administration</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#162421]">
            Good day, <em className="italic text-[#0F4C45]">clinic overview.</em>
          </h1>
        </div>

        {/* Clean Tinted Editorial KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {kpis.map((k, idx) => {
            const Icon = k.icon
            return (
              <motion.div
                key={k.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                style={{ backgroundColor: k.bg, borderColor: k.border }}
                className="rounded-3xl border p-6 flex flex-col justify-between min-h-[150px]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#52645F]">{k.num}</span>
                  <Icon className="size-5" style={{ color: k.ink }} />
                </div>
                <div className="mt-6">
                  <p className="font-editorial text-4xl font-medium text-[#162421] tabular-nums leading-none">
                    {k.value}
                  </p>
                  <p className="text-xs font-medium text-[#52645F] mt-2">{k.label}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Latest Bookings Ledger */}
        <div className="rounded-3xl border border-[#E4DDD0] bg-white overflow-hidden">
          <div className="px-6 py-5 border-b border-[#EFE8DC] flex items-center justify-between">
            <div>
              <h2 className="font-editorial text-xl font-medium text-[#162421]">Latest Bookings</h2>
              <p className="text-xs text-[#52645F] mt-0.5">Recent appointments across every department</p>
            </div>
            <span className="font-mono text-[11px] text-[#52645F] tabular-nums">
              {dashData.latestAppointments.length} shown
            </span>
          </div>

          <div className="divide-y divide-[#EFE8DC]">
            {dashData.latestAppointments.map((item) => (
              <div
                key={item._id}
                className="flex items-center px-6 py-4 gap-4 hover:bg-[#FBF8F3] transition-colors"
              >
                <img className="rounded-full size-11 object-cover bg-[#E4ECE7] border border-[#E4DDD0] shrink-0" src={item.docData.image} alt={item.docData.name} />
                <div className="flex-1 min-w-0">
                  <p className="font-editorial text-base font-medium text-[#162421] truncate">{item.docData.name}</p>
                  <p className="font-mono text-xs text-[#52645F] tabular-nums mt-0.5">{slotDateFormat(item.slotDate)}</p>
                </div>
                {item.cancelled ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF0EE] border border-[#E05A47]/30 px-3 py-1 text-xs font-semibold text-[#C84735]">
                    <XCircle className="size-3.5" /> Cancelled
                  </span>
                ) : item.isCompleted ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF5F1] border border-[#2F7A5E]/30 px-3 py-1 text-xs font-semibold text-[#2F7A5E]">
                    <CheckCircle2 className="size-3.5" /> Completed
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => cancelAppointment(item._id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E05A47]/40 hover:bg-[#FDF0EE] px-3.5 py-1.5 text-xs font-semibold text-[#C84735] transition active:scale-95"
                  >
                    <XCircle className="size-3.5" /> Cancel
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  )
}

export default Dashboard
