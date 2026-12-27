import React, { useContext, useEffect } from 'react'
import { XCircle, CheckCircle2 } from 'lucide-react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'

const DoctorAppointments = () => {
  const { dToken, appointments, getAppointments, completeAppointment, cancelAppointment } = useContext(DoctorContext)
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext)

  useEffect(() => {
    if (dToken) {
      getAppointments()
    }
  }, [dToken])

  return (
    <div className="w-full max-w-6xl p-5 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C84735] mb-1.5">Patient Queue</p>
          <h1 className="font-editorial text-3xl font-medium text-[#162421]">
            Scheduled <em className="italic text-[#0F4C45]">visits.</em>
          </h1>
        </div>
        <span className="rounded-full border border-[#D1C7B6] bg-white px-4 py-1.5 font-mono text-xs text-[#52645F] tabular-nums">
          {appointments.length} total
        </span>
      </div>

      <div className="rounded-3xl border border-[#E4DDD0] bg-white overflow-hidden">
        <div className="max-h-[74vh] overflow-auto">
          <div className="max-sm:hidden grid grid-cols-[0.5fr_2.2fr_1fr_0.8fr_2.6fr_1fr_1.4fr] gap-2 py-3.5 px-6 border-b border-[#E4DDD0] bg-[#FBF8F3] font-mono text-[10px] uppercase tracking-[0.14em] text-[#52645F] sticky top-0 z-10">
            <p>#</p>
            <p>Patient</p>
            <p>Payment</p>
            <p>Age</p>
            <p>Date &amp; Time</p>
            <p>Fee</p>
            <p className="text-right">Action</p>
          </div>

          <div className="divide-y divide-[#EFE8DC] text-sm">
            {[...appointments].reverse().map((item, index) => (
              <div
                key={item._id}
                className="flex flex-wrap justify-between sm:grid grid-cols-[0.5fr_2.2fr_1fr_0.8fr_2.6fr_1fr_1.4fr] gap-2 items-center py-3.5 px-6 hover:bg-[#FBF8F3] transition-colors"
              >
                <p className="max-sm:hidden font-mono text-xs text-[#8A9792] tabular-nums">{index + 1}</p>
                <div className="flex items-center gap-2.5 min-w-0">
                  <img className="size-9 rounded-full object-cover border border-[#E4DDD0] shrink-0" src={item.userData.image} alt="" />
                  <p className="font-medium text-[#162421] truncate">{item.userData.name}</p>
                </div>
                <div>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      item.payment
                        ? 'bg-[#EDF4F8] border-[#2E6F95]/25 text-[#2E6F95]'
                        : 'bg-[#FCF4E6] border-[#EDD5A6] text-[#9A5B09]'
                    }`}
                  >
                    {item.payment ? 'Online' : 'Cash'}
                  </span>
                </div>
                <p className="max-sm:hidden font-mono text-xs text-[#52645F] tabular-nums">{calculateAge(item.userData.dob)}</p>
                <p className="font-mono text-xs text-[#162421] tabular-nums">{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
                <p className="font-mono text-xs font-semibold text-[#0F4C45] tabular-nums">{currency}{item.amount}</p>
                <div className="sm:flex sm:justify-end">
                  {item.cancelled ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF0EE] border border-[#E05A47]/30 px-3 py-1 text-[11px] font-semibold text-[#C84735]">
                      <XCircle className="size-3" /> Cancelled
                    </span>
                  ) : item.isCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF5F1] border border-[#2F7A5E]/30 px-3 py-1 text-[11px] font-semibold text-[#2F7A5E]">
                      <CheckCircle2 className="size-3" /> Completed
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cancelAppointment(item._id)}
                        aria-label="Cancel appointment"
                        className="size-8 rounded-full border border-[#E05A47]/40 hover:bg-[#FDF0EE] text-[#C84735] flex items-center justify-center active:scale-95 transition"
                      >
                        <XCircle className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => completeAppointment(item._id)}
                        aria-label="Complete appointment"
                        className="size-8 rounded-full border border-[#2F7A5E]/35 bg-[#EEF5F1] hover:bg-[#2F7A5E] text-[#2F7A5E] hover:text-white flex items-center justify-center active:scale-95 transition"
                      >
                        <CheckCircle2 className="size-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorAppointments
