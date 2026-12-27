import React, { useContext, useEffect } from 'react'
import { XCircle, CheckCircle2 } from 'lucide-react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, cancelAppointment } = useContext(AdminContext)
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext)

  useEffect(() => {
    if (aToken) {
      getAllAppointments()
    }
  }, [aToken])

  return (
    <div className="w-full max-w-6xl p-5 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E05A47] mb-1.5">Bookings Ledger</p>
          <h1 className="font-editorial text-3xl font-medium text-[#162421]">
            All <em className="italic text-[#0F4C45]">appointments.</em>
          </h1>
        </div>
        <span className="rounded-full border border-[#D1C7B6] bg-white px-4 py-1.5 font-mono text-xs text-[#52645F] tabular-nums">
          {appointments.length} records
        </span>
      </div>

      <div className="rounded-3xl border border-[#E4DDD0] bg-white overflow-hidden">
        <div className="max-h-[74vh] overflow-auto">
          <div className="hidden sm:grid grid-cols-[0.5fr_2.5fr_0.8fr_2.5fr_2.5fr_1fr_1.3fr] py-3.5 px-6 border-b border-[#E4DDD0] bg-[#FBF8F3] font-mono text-[10px] uppercase tracking-[0.14em] text-[#52645F] sticky top-0 z-10">
            <p>#</p>
            <p>Patient</p>
            <p>Age</p>
            <p>Date &amp; Time</p>
            <p>Physician</p>
            <p>Fee</p>
            <p className="text-right">Status</p>
          </div>

          <div className="divide-y divide-[#EFE8DC] text-sm">
            {[...appointments].reverse().map((item, index) => (
              <div
                key={item._id}
                className="flex flex-wrap justify-between sm:grid grid-cols-[0.5fr_2.5fr_0.8fr_2.5fr_2.5fr_1fr_1.3fr] items-center gap-3 py-3.5 px-6 hover:bg-[#FBF8F3] transition-colors"
              >
                <p className="hidden sm:block font-mono text-xs text-[#8A9792] tabular-nums">{index + 1}</p>
                <div className="flex items-center gap-2.5 min-w-0">
                  <img className="size-9 rounded-full object-cover border border-[#E4DDD0] shrink-0" src={item.userData.image} alt="" />
                  <p className="font-medium text-[#162421] truncate">{item.userData.name}</p>
                </div>
                <p className="hidden sm:block font-mono text-xs text-[#52645F] tabular-nums">{calculateAge(item.userData.dob)}</p>
                <p className="font-mono text-xs text-[#162421] tabular-nums">{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
                <div className="flex items-center gap-2.5 min-w-0">
                  <img className="size-9 rounded-full object-cover bg-[#E4ECE7] border border-[#E4DDD0] shrink-0" src={item.docData.image} alt="" />
                  <p className="text-[#52645F] truncate">{item.docData.name}</p>
                </div>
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
                    <button
                      type="button"
                      onClick={() => cancelAppointment(item._id)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E05A47]/40 hover:bg-[#FDF0EE] px-3 py-1 text-xs font-semibold text-[#C84735] transition active:scale-95"
                    >
                      <XCircle className="size-3.5" /> Cancel
                    </button>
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

export default AllAppointments
