import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import BrandLogo from './BrandLogo'

const Footer = () => {
  return (
    <footer className="bg-[#0E2E2A] text-[#C8D9D4]">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#E05A47] via-[#E9A23B] to-[#3D8B6E]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" onClick={() => window.scrollTo(0, 0)} className="inline-flex">
              <BrandLogo theme="dark" />
            </Link>
            <p className="font-editorial italic text-xl text-[#FBF8F3] max-w-sm leading-snug pt-1">
              Smart scheduling, warm human care.
            </p>
            <p className="text-sm leading-relaxed text-[#A8C1BA] max-w-sm">
              Connecting patients with verified doctors through live slot visibility and secure online consultation payments.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F29C8F] mb-4">Directory</p>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" onClick={() => window.scrollTo(0, 0)} className="hover:text-[#FBF8F3] transition-colors">Home</Link></li>
              <li><Link to="/doctors" onClick={() => window.scrollTo(0, 0)} className="hover:text-[#FBF8F3] transition-colors">Find Doctors</Link></li>
              <li><Link to="/about" onClick={() => window.scrollTo(0, 0)} className="hover:text-[#FBF8F3] transition-colors">Our Approach</Link></li>
              <li><Link to="/contact" onClick={() => window.scrollTo(0, 0)} className="hover:text-[#FBF8F3] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F29C8F] mb-4">Reach the clinic</p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#E9A23B] flex-shrink-0" />
                <span className="tabular-nums">+91-7974506515</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#E9A23B] flex-shrink-0" />
                <span>healix@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E9A23B] flex-shrink-0 mt-0.5" />
                <span>23, Adarsh Maullik Nagar, Sukhliya, Indore, Madhya Pradesh 452011, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#FBF8F3]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A8C1BA]">
          <p>© {new Date().getFullYear()} Healix. All rights reserved.</p>
          <p className="font-mono text-[11px]">Care, without the waiting room.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
