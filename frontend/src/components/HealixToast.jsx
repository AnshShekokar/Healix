import React from 'react'
import { ToastContainer, Slide } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Check, AlertCircle, AlertTriangle, Info, X } from 'lucide-react'

const renderToastIcon = ({ type }) => {
  switch (type) {
    case 'success':
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF5F1] border border-[#2F7A5E]/25 text-[#2F7A5E]">
          <Check size={14} strokeWidth={2.4} />
        </span>
      )
    case 'error':
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FDF0EE] border border-[#E05A47]/25 text-[#E05A47]">
          <AlertCircle size={14} strokeWidth={2.2} />
        </span>
      )
    case 'warning':
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FEF7EA] border border-[#E9A23B]/30 text-[#B87414]">
          <AlertTriangle size={14} strokeWidth={2.2} />
        </span>
      )
    default:
      return (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF3F2] border border-[#0F4C45]/20 text-[#0F4C45]">
          <Info size={14} strokeWidth={2.2} />
        </span>
      )
  }
}

const HealixCloseButton = ({ closeToast }) => (
  <button
    type="button"
    onClick={closeToast}
    aria-label="Dismiss notification"
    className="hx-toast-close"
  >
    <X size={13} strokeWidth={2.2} />
  </button>
)

const HealixToast = () => (
  <ToastContainer
    className="hx-toast-container"
    toastClassName="hx-toast"
    position="bottom-right"
    theme="light"
    transition={Slide}
    autoClose={3200}
    limit={3}
    newestOnTop
    closeOnClick
    pauseOnHover
    draggable={false}
    icon={renderToastIcon}
    closeButton={HealixCloseButton}
  />
)

export default HealixToast
