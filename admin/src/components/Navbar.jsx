import { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import { ShieldCheck, Stethoscope } from 'lucide-react'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'

const routeTitles = {
  '/admin-dashboard': 'Clinic Overview',
  '/all-appointments': 'All Appointments',
  '/add-doctor': 'Onboard Physician',
  '/doctor-list': 'Medical Roster',
  '/doctor-dashboard': 'Practice Overview',
  '/doctor-appointments': 'Patient Queue',
  '/doctor-profile': 'Physician Profile',
}

const Navbar = () => {
  const { aToken } = useContext(AdminContext)
  const { dToken } = useContext(DoctorContext)
  const { pathname } = useLocation()

  const title = routeTitles[pathname] || 'Healix Ledger'

  return (
    <header className="sticky top-0 z-30 h-[64px] bg-[#F6F2EB]/95 backdrop-blur-md border-b border-[#E4DDD0] px-5 sm:px-8 flex items-center justify-between">
      <div className="flex items-center gap-3 min-w-0">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52645F] hidden sm:inline">
          Healix Ledger /
        </span>
        <span className="font-editorial text-lg font-medium text-[#162421] truncate">
          {title}
        </span>
      </div>

      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold border ${
          aToken
            ? 'bg-[#EEF5F1] border-[#CFE0D6] text-[#0F4C45]'
            : 'bg-[#FCEEEB] border-[#F2C9C2] text-[#C84735]'
        }`}
      >
        {aToken ? <ShieldCheck className="size-3.5" /> : <Stethoscope className="size-3.5" />}
        {aToken ? 'Administrator' : dToken ? 'Physician' : 'Staff'}
      </span>
    </header>
  )
}

export default Navbar
