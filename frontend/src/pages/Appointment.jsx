import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { BadgeCheck, CalendarClock, ShieldCheck, AlertCircle, RotateCw, ArrowRight } from 'lucide-react'
import { AppContext } from '../context/AppContext'
import RelatedDoctors from '../components/RelatedDoctors'

const DAYS_OF_WEEK = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const SLOT_SYNC_INTERVAL_MS = 3000
const TIME_PATTERN = /^(\d{1,2}):(\d{2})(?:\s*([ap]m))?$/i

const formatSlotTime = (date) => {
  const hours24 = date.getHours()
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const period = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = String(hours24 % 12 === 0 ? 12 : hours24 % 12).padStart(2, '0')
  return `${hours12}:${minutes} ${period}`
}

const parseSlotMinutes = (rawTime) => {
  if (typeof rawTime !== 'string') return null
  const match = rawTime.replace(/\s+/g, ' ').trim().match(TIME_PATTERN)
  if (!match) return null

  let hours = Number(match[1])
  const minutes = Number(match[2])
  const period = match[3]?.toLowerCase()
  if (minutes < 0 || minutes > 59) return null

  if (period) {
    if (hours < 1 || hours > 12) return null
    if (period === 'pm' && hours !== 12) hours += 12
    if (period === 'am' && hours === 12) hours = 0
  } else if (hours < 0 || hours > 23) {
    return null
  }

  return hours * 60 + minutes
}

const Appointment = () => {
  const { docId } = useParams()
  const { doctors, doctorsLoading, slowLoading, doctorsError, getDoctorsData, currencySymbol, backendUrl, token } = useContext(AppContext)
  const navigate = useNavigate()

  const docInfo = useMemo(() => doctors.find((doc) => doc._id === docId) || null, [doctors, docId])

  const [liveSlotsData, setLiveSlotsData] = useState(null)
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')
  const [isBooking, setIsBooking] = useState(false)

  const selectedSlotRef = useRef({ slotDate: '', slotTime: '' })
  const lastSlotsSignatureRef = useRef('')
  const hasAutoSelectedDayRef = useRef(false)

  const activeAvailability = liveSlotsData ? liveSlotsData.available : docInfo?.available
  const activeSlotsBooked = liveSlotsData ? liveSlotsData.slots_booked : (docInfo?.slots_booked || {})

  const docSlots = useMemo(() => {
    if (!docInfo) return []
    const today = new Date()
    const days = []

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today)
      currentDate.setDate(today.getDate() + i)

      const endTime = new Date(today)
      endTime.setDate(today.getDate() + i)
      endTime.setHours(21, 0, 0, 0)

      if (i === 0) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0, 0, 0)
      } else {
        currentDate.setHours(10, 0, 0, 0)
      }

      const dayDate = new Date(currentDate)
      const slotDate = `${currentDate.getDate()}_${currentDate.getMonth() + 1}_${currentDate.getFullYear()}`
      const bookedForDay = activeSlotsBooked?.[slotDate] || []
      const bookedMinuteSet = new Set(bookedForDay.map(parseSlotMinutes).filter((m) => m !== null))

      const timeSlots = []
      while (currentDate < endTime) {
        const formattedTime = formatSlotTime(currentDate)
        const slotMinute = currentDate.getHours() * 60 + currentDate.getMinutes()

        if (!bookedMinuteSet.has(slotMinute) && !bookedForDay.includes(formattedTime)) {
          timeSlots.push({ datetime: new Date(currentDate), time: formattedTime })
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }

      days.push({ date: dayDate, slotDate, slots: timeSlots })
    }

    return days
  }, [docInfo, activeSlotsBooked])

  useEffect(() => {
    selectedSlotRef.current = { slotDate: docSlots[slotIndex]?.slotDate || '', slotTime }
  }, [docSlots, slotIndex, slotTime])

  useEffect(() => {
    setLiveSlotsData(null)
    lastSlotsSignatureRef.current = ''
    hasAutoSelectedDayRef.current = false
    setSlotIndex(0)
    setSlotTime('')
  }, [docId])

  useEffect(() => {
    if (hasAutoSelectedDayRef.current || docSlots.length === 0) return
    hasAutoSelectedDayRef.current = true
    if (docSlots[0]?.slots.length === 0) {
      const firstOpenDay = docSlots.findIndex((day) => day.slots.length > 0)
      if (firstOpenDay !== -1) setSlotIndex(firstOpenDay)
    }
  }, [docSlots])

  const syncLiveSlots = useCallback(
    async (notifyIfSelectedTaken = true) => {
      if (!docId || !backendUrl) return
      try {
        const { data } = await axios.get(`${backendUrl}/api/doctor/slots/${docId}`)
        if (!data.success) return

        const nextPayload = {
          available: data.available,
          slots_booked: data.slots_booked || {},
        }
        const signature = JSON.stringify(nextPayload)

        if (signature !== lastSlotsSignatureRef.current) {
          lastSlotsSignatureRef.current = signature
          setLiveSlotsData(nextPayload)

          const { slotDate: curDate, slotTime: curTime } = selectedSlotRef.current
          if (curDate && curTime) {
            const bookedForSelectedDay = nextPayload.slots_booked[curDate] || []
            const selectedMinute = parseSlotMinutes(curTime)
            const takenNow = bookedForSelectedDay.some(
              (b) => b === curTime || (selectedMinute !== null && parseSlotMinutes(b) === selectedMinute)
            )
            if (takenNow) {
              setSlotTime('')
              if (notifyIfSelectedTaken) {
                toast.info('That slot was just booked — showing updated free slots.')
              }
            }
          }
        }
      } catch {
        // Silent background sync
      }
    },
    [backendUrl, docId]
  )

  useEffect(() => {
    if (!docId) return
    syncLiveSlots(false)

    const handleFocusOrVisible = () => {
      if (document.visibilityState === 'visible') syncLiveSlots(true)
    }
    const intervalId = setInterval(() => {
      if (document.visibilityState === 'visible') syncLiveSlots(true)
    }, SLOT_SYNC_INTERVAL_MS)

    window.addEventListener('focus', handleFocusOrVisible)
    document.addEventListener('visibilitychange', handleFocusOrVisible)

    return () => {
      clearInterval(intervalId)
      window.removeEventListener('focus', handleFocusOrVisible)
      document.removeEventListener('visibilitychange', handleFocusOrVisible)
    }
  }, [docId, syncLiveSlots])

  const bookAppointment = async () => {
    if (!token) {
      toast.warn('Login to book appointment')
      return navigate('/login')
    }
    if (activeAvailability === false) {
      toast.error('Doctor is currently unavailable')
      return
    }
    const selectedDay = docSlots[slotIndex]
    if (!selectedDay || selectedDay.slots.length === 0) {
      toast.warn('No slots available for selected date')
      return
    }
    if (!slotTime) {
      toast.warn('Please select a time slot')
      return
    }
    if (isBooking) return

    setIsBooking(true)
    try {
      const slotDate = selectedDay.slotDate
      const { data } = await axios.post(
        backendUrl + '/api/user/book-appointment',
        { docId, slotDate, slotTime },
        { headers: { token } }
      )

      if (data.success) {
        toast.success(data.message)
        setLiveSlotsData((prev) => {
          const base = prev || { available: docInfo?.available ?? true, slots_booked: docInfo?.slots_booked || {} }
          const existingDaySlots = base.slots_booked[slotDate] || []
          const next = {
            ...base,
            slots_booked: { ...base.slots_booked, [slotDate]: [...existingDaySlots, slotTime] },
          }
          lastSlotsSignatureRef.current = JSON.stringify(next)
          return next
        })
        setSlotTime('')
        getDoctorsData(true)
        navigate('/my-appointments')
      } else {
        toast.error(data.message)
        setSlotTime('')
        await syncLiveSlots(false)
        getDoctorsData(true)
      }
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || error.message)
      await syncLiveSlots(false)
    } finally {
      setIsBooking(false)
    }
  }

  if (doctorsLoading) {
    return (
      <div className="py-24 text-center text-[#52645F] text-sm">
        {slowLoading ? 'Loading doctor details... (waking up clinic server)' : 'Loading doctor details...'}
      </div>
    )
  }

  if (doctorsError) {
    return (
      <div className="max-w-lg mx-auto my-20 rounded-3xl border border-[#E05A47]/35 bg-[#FDF2F0] p-10 flex flex-col items-center gap-3 text-center">
        <AlertCircle className="w-8 h-8 text-[#C84735]" />
        <p className="font-editorial text-xl text-[#162421]">Unable to load doctor details</p>
        <button
          onClick={() => getDoctorsData()}
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#0F4C45] px-6 py-2.5 text-xs font-semibold text-[#FBF8F3]"
        >
          <RotateCw className="w-3.5 h-3.5" /> Retry
        </button>
      </div>
    )
  }

  const currentDaySlots = docSlots[slotIndex]?.slots || []

  return docInfo ? (
    <div className="bg-[#FBF8F3] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Physician Header */}
        <div className="rounded-[2.25rem] bg-[#F3EDE3] border border-[#E4DDD0] p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center hx-rise">
          <div className="md:col-span-4 flex justify-center">
            <div className="w-full max-w-[300px] overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-[#0F4C45] pt-6 px-3 shadow-xl border-2 border-white">
              <img className="w-full h-auto object-cover object-top" src={docInfo.image} alt={docInfo.name} />
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold border bg-white ${
                  activeAvailability === false
                    ? 'border-[#D1C7B6] text-[#52645F]'
                    : 'border-[#2F7A5E]/30 text-[#2F7A5E]'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${activeAvailability === false ? 'bg-[#9CA6A2]' : 'bg-[#2F7A5E] animate-pulse'}`} />
                {activeAvailability === false ? 'Unavailable' : 'Accepting appointments'}
              </span>
              <span className="rounded-full bg-white border border-[#E4DDD0] px-3 py-1 font-mono text-[11px] font-medium text-[#52645F]">
                {docInfo.experience}
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#162421] inline-flex items-center gap-2">
              {docInfo.name}
              <BadgeCheck className="w-6 h-6 text-[#0F4C45]" />
            </h1>
            <p className="text-sm font-medium text-[#E05A47] mt-1">
              {docInfo.degree} · {docInfo.speciality}
            </p>

            <p className="mt-5 text-sm sm:text-[15px] text-[#52645F] leading-relaxed max-w-2xl">
              {docInfo.about}
            </p>

            <div className="mt-7 pt-6 border-t border-[#DDD4C4] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645F]">Consultation Fee</p>
                <p className="font-editorial text-3xl font-medium text-[#0F4C45] tabular-nums mt-0.5">
                  {currencySymbol}{docInfo.fees}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF5F1] border border-[#CFE0D6] px-4 py-2 text-xs font-medium text-[#0F4C45]">
                <ShieldCheck className="w-4 h-4 text-[#2F7A5E]" />
                Verified Razorpay online checkout
              </div>
            </div>
          </div>
        </div>

        {/* Appointment Slot Selector */}
        <div className="mt-10 rounded-[2rem] border border-[#E4DDD0] bg-white p-6 sm:p-9 shadow-sm hx-rise">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-5 border-b border-[#EFE8DC]">
            <div>
              <h2 className="font-editorial text-2xl font-medium text-[#162421] flex items-center gap-2">
                <CalendarClock className="w-5 h-5 text-[#E05A47]" />
                Reserve a time slot
              </h2>
              <p className="text-xs text-[#52645F] mt-1">Live availability refreshes every 3 seconds.</p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#2F7A5E] bg-[#EEF5F1] border border-[#CFE0D6] px-3.5 py-1.5 rounded-full tabular-nums">
              <span className="w-2 h-2 bg-[#2F7A5E] rounded-full animate-pulse" />
              {currentDaySlots.length} open slots
            </span>
          </div>

          {activeAvailability === false ? (
            <p className="p-5 rounded-2xl bg-[#FBF8F3] border border-[#E4DDD0] text-sm text-[#52645F]">
              This physician is currently unavailable for new bookings.
            </p>
          ) : (
            <>
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                {docSlots.map((day, index) => {
                  const hasSlots = day.slots.length > 0
                  const isSelected = slotIndex === index
                  return (
                    <button
                      type="button"
                      key={day.slotDate}
                      onClick={() => {
                        setSlotIndex(index)
                        setSlotTime('')
                      }}
                      className={`flex flex-col items-center justify-center py-4 px-5 min-w-[78px] rounded-2xl transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#0F4C45] text-[#FBF8F3] shadow-md'
                          : hasSlots
                          ? 'bg-[#FBF8F3] border border-[#E4DDD0] text-[#162421] hover:border-[#0F4C45]'
                          : 'bg-[#FBF8F3] border border-[#EFE8DC] text-[#A8B2AE]'
                      }`}
                    >
                      <span className="font-mono text-[10px] tracking-[0.14em]">{DAYS_OF_WEEK[day.date.getDay()]}</span>
                      <span className="font-editorial text-2xl font-medium tabular-nums mt-0.5">{day.date.getDate()}</span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645F] mb-3">Available Times</p>
                {currentDaySlots.length === 0 ? (
                  <p className="text-sm text-[#52645F] bg-[#FBF8F3] border border-[#E4DDD0] rounded-2xl p-4">
                    No free slots left on this day — please pick another date.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2.5">
                    {currentDaySlots.map((item) => (
                      <button
                        type="button"
                        key={item.time}
                        onClick={() => setSlotTime(item.time)}
                        className={`font-mono text-xs font-medium px-4 py-2.5 rounded-full tabular-nums transition-all ${
                          item.time === slotTime
                            ? 'bg-[#E05A47] text-white shadow-sm'
                            : 'bg-[#FBF8F3] text-[#162421] border border-[#E4DDD0] hover:border-[#0F4C45] hover:bg-[#EEF5F1]'
                        }`}
                      >
                        {item.time}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  disabled={isBooking || currentDaySlots.length === 0}
                  onClick={bookAppointment}
                  className={`inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#0B3934] text-[#FBF8F3] text-sm font-semibold px-9 py-3.5 shadow-md transition-all ${
                    isBooking || currentDaySlots.length === 0 ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'
                  }`}
                >
                  <span>{isBooking ? 'Confirming...' : 'Confirm appointment'}</span>
                  {!isBooking && <ArrowRight className="w-4 h-4 text-[#F29C8F]" />}
                </button>
                {slotTime && (
                  <span className="font-mono text-xs font-medium text-[#0F4C45] bg-[#EEF5F1] border border-[#CFE0D6] rounded-full px-3.5 py-1.5 tabular-nums">
                    Selected: {slotTime}
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
      </div>
    </div>
  ) : (
    <div className="py-24 text-center text-[#52645F] text-sm">Doctor not found.</div>
  )
}

export default Appointment
