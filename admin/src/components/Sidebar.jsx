import { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, CalendarCheck, UserPlus, Users, UserCircle, LogOut } from 'lucide-react'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'
import BrandLogo from './BrandLogo'

const Sidebar = () => {
  const { aToken, setAToken } = useContext(AdminContext)
  const { dToken, setDToken } = useContext(DoctorContext)
  const navigate = useNavigate()

  const logout = () => {
    navigate('/')
    if (aToken) {
      setAToken('')
      localStorage.removeItem('aToken')
    }
    if (dToken) {
      setDToken('')
      localStorage.removeItem('dToken')
    }
  }

  const adminItems = [
    { to: '/admin-dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/all-appointments', label: 'Appointments', icon: CalendarCheck },
    { to: '/add-doctor', label: 'Add Physician', icon: UserPlus },
    { to: '/doctor-list', label: 'Roster', icon: Users },
  ]

  const doctorItems = [
    { to: '/doctor-dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/doctor-appointments', label: 'Queue', icon: CalendarCheck },
    { to: '/doctor-profile', label: 'Profile', icon: UserCircle },
  ]

  const items = aToken ? adminItems : dToken ? doctorItems : []

  return (
    <aside className="sticky top-0 h-screen bg-[#0F4C45] text-[#C8DDD7] w-[68px] md:w-64 shrink-0 flex flex-col justify-between p-3 md:p-5 border-r border-[#0B3530]">
      <div>
        <div className="px-1 md:px-2 pt-1 pb-6 border-b border-[#FBF8F3]/12 flex items-center justify-center md:justify-start">
          <button type="button" onClick={() => navigate(aToken ? '/admin-dashboard' : '/doctor-dashboard')}>
            <span className="hidden md:inline-flex">
              <BrandLogo theme="dark" />
            </span>
            <span className="md:hidden inline-flex size-9 rounded-xl bg-[#FBF8F3] items-center justify-center">
              <span className="size-2.5 rounded-full bg-[#E05A47]" />
            </span>
          </button>
        </div>

        <p className="hidden md:block font-mono text-[10px] uppercase tracking-[0.18em] text-[#8FB2A9] px-3 pt-6 pb-2.5">
          {aToken ? 'Clinic Admin' : 'Doctor Desk'}
        </p>

        <nav className="mt-4 md:mt-0 flex flex-col gap-1">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center justify-center md:justify-start gap-3 rounded-xl px-2.5 md:px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#FBF8F3] text-[#0F4C45] font-semibold shadow-sm'
                    : 'text-[#CBE0DA] hover:bg-[#FBF8F3]/10 hover:text-[#FBF8F3]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`size-4.5 shrink-0 ${isActive ? 'text-[#E05A47]' : 'text-[#8FB2A9]'}`} />
                  <span className="hidden md:block">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <button
        type="button"
        onClick={logout}
        className="flex items-center justify-center md:justify-start gap-3 rounded-xl border border-[#FBF8F3]/18 hover:bg-[#E05A47] hover:border-[#E05A47] px-2.5 md:px-3.5 py-2.5 text-sm font-medium text-[#FBF8F3] transition-colors"
      >
        <LogOut className="size-4 shrink-0" />
        <span className="hidden md:block">Sign out</span>
      </button>
    </aside>
  )
}

export default Sidebar
