import { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability } = useContext(AdminContext)

  useEffect(() => {
    if (aToken) {
      getAllDoctors()
    }
  }, [aToken])

  return (
    <div className="p-5 sm:p-8 max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E05A47] mb-1.5">Medical Roster</p>
          <h1 className="font-editorial text-3xl font-medium text-[#162421]">
            All <em className="italic text-[#0F4C45]">physicians.</em>
          </h1>
        </div>
        <span className="rounded-full border border-[#D1C7B6] bg-white px-4 py-1.5 font-mono text-xs text-[#52645F] tabular-nums">
          {doctors.length} registered
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {doctors.map((item) => (
          <article
            key={item._id}
            className="group rounded-t-[2rem] rounded-b-2xl border border-[#DDD4C4] bg-white overflow-hidden hover:border-[#0F4C45]/50 hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <div className="relative bg-[#E4ECE7] aspect-[4/4.2] overflow-hidden">
              <img className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" src={item.image} alt={item.name} />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="font-editorial text-base font-medium text-[#162421] truncate">{item.name}</p>
                <p className="text-xs text-[#52645F] mt-0.5">{item.speciality}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#EFE8DC] flex items-center justify-between">
                <span className={`text-xs font-semibold ${item.available ? 'text-[#2F7A5E]' : 'text-[#7C8985]'}`}>
                  {item.available ? 'Available' : 'Paused'}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={item.available}
                  aria-label={`Toggle availability for ${item.name}`}
                  onClick={() => changeAvailability(item._id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    item.available ? 'bg-[#2F7A5E]' : 'bg-[#D6CEC0]'
                  }`}
                >
                  <span
                    className={`inline-block size-4 transform rounded-full bg-white shadow transition-transform ${
                      item.available ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default DoctorsList
