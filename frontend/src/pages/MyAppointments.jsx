import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { CalendarCheck, Clock, MapPin, CreditCard, XCircle, CheckCircle2, ArrowRight } from 'lucide-react'
import { AppContext } from '../context/AppContext'

const MyAppointments = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext)

  const [appointments, setAppointments] = useState([])
  const months = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const navigate = useNavigate()

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split('_')
    return dateArray[0] + ' ' + months[Number(dateArray[1])] + ' ' + dateArray[2]
  }

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
      if (data.success) {
        setAppointments(data.appointments.reverse())
        console.log(data.appointments)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { appointmentId }, { headers: { token } })
      if (data.success) {
        toast.success(data.message)
        getUserAppointments()
        getDoctorsData()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Appointment Payment',
      description: 'Appointment Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        console.log(response)
        try {
          const { data } = await axios.post(backendUrl + '/api/user/verify-razorpay', response, { headers: { token } })
          if (data.success) {
            getUserAppointments()
            navigate('/my-appointments')
          }
        } catch (error) {
          console.log(error)
          toast.error(error.message)
        }
      },
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const appointmentRazorpay = async (appointmentId) => {
    try {
      const { data } = await axios.post(backendUrl + '/api/user/payment-razorpay', { appointmentId }, { headers: { token } })
      if (data.success) {
        initPay(data.order)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (token) {
      getUserAppointments()
    } else {
      navigate('/login')
    }
  }, [token])

  return (
    <div className="bg-[#FBF8F3] min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#E4DDD0] mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E05A47] mb-2">Patient Schedule</p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#162421]">
              My <em className="italic text-[#0F4C45]">appointments.</em>
            </h1>
          </div>
          <span className="font-mono text-xs text-[#52645F] bg-white border border-[#E4DDD0] rounded-full px-4 py-1.5 tabular-nums">
            {appointments.length} total
          </span>
        </div>

        {appointments.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-[#D1C7B6] bg-white p-14 text-center">
            <CalendarCheck className="w-10 h-10 text-[#0F4C45] mx-auto mb-3" />
            <h2 className="font-editorial text-2xl text-[#162421]">No appointments scheduled</h2>
            <p className="text-sm text-[#52645F] mt-1">Browse specialists to book your first consultation.</p>
            <button
              onClick={() => navigate('/doctors')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#0B3934] px-7 py-3 text-sm font-semibold text-[#FBF8F3] transition"
            >
              Find a doctor <ArrowRight className="w-4 h-4 text-[#F29C8F]" />
            </button>
          </div>
        ) : (
          <div className="rounded-[2rem] border border-[#E4DDD0] bg-white divide-y divide-[#EFE8DC] overflow-hidden shadow-sm">
            {appointments.map((item, index) => (
              <div
                key={item._id || index}
                className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 hover:bg-[#FBF8F3] transition-colors"
              >
                <div className="w-24 h-24 rounded-2xl bg-[#E4ECE7] overflow-hidden flex-shrink-0 border border-[#E4DDD0]">
                  <img className="w-full h-full object-cover object-top" src={item.docData.image} alt={item.docData.name} />
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="font-editorial text-xl font-medium text-[#162421]">{item.docData.name}</h2>
                  <p className="text-xs font-medium text-[#E05A47]">{item.docData.speciality}</p>
                  <div className="mt-3 space-y-1 text-xs text-[#52645F]">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-[#0F4C45]" />
                      <span>{item.docData.address.line1}, {item.docData.address.line2}</span>
                    </p>
                    <p className="flex items-center gap-2 font-mono font-medium text-[#162421] tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#E9A23B]" />
                      {slotDateFormat(item.slotDate)} · {item.slotTime}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full sm:w-44 flex-shrink-0">
                  {!item.cancelled && item.payment && !item.isCompleted && (
                    <span className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#EDF4F8] border border-[#2E6F95]/25 text-[#2E6F95] text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Paid
                    </span>
                  )}
                  {!item.cancelled && !item.payment && !item.isCompleted && (
                    <button
                      onClick={() => appointmentRazorpay(item._id)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#0F4C45] hover:bg-[#0B3934] text-[#FBF8F3] text-xs font-semibold transition active:scale-95"
                    >
                      <CreditCard className="w-3.5 h-3.5 text-[#F29C8F]" /> Pay online
                    </button>
                  )}
                  {!item.cancelled && !item.payment && !item.isCompleted && (
                    <button
                      onClick={() => cancelAppointment(item._id)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-[#E05A47]/40 hover:bg-[#FDF0EE] text-[#C84735] text-xs font-semibold transition active:scale-95"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Cancel visit
                    </button>
                  )}
                  {item.cancelled && !item.isCompleted && (
                    <span className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#FDF0EE] border border-[#E05A47]/30 text-[#C84735] text-xs font-semibold">
                      <XCircle className="w-3.5 h-3.5" /> Cancelled
                    </span>
                  )}
                  {item.isCompleted && (
                    <span className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#EEF5F1] border border-[#2F7A5E]/30 text-[#2F7A5E] text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyAppointments
