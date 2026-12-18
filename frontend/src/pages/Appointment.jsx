import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import axios from 'axios'
import { toast } from 'react-toastify'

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

  const docInfo = useMemo(() => doctors.find(doc => doc._id === docId) || null, [doctors, docId])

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
      const bookedMinuteSet = new Set(
        bookedForDay.map(parseSlotMinutes).filter((m) => m !== null)
      )

      const timeSlots = []
      while (currentDate < endTime) {
        const formattedTime = formatSlotTime(currentDate)
        const slotMinute = currentDate.getHours() * 60 + currentDate.getMinutes()

        if (!bookedMinuteSet.has(slotMinute) && !bookedForDay.includes(formattedTime)) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime
          })
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }

      days.push({
        date: dayDate,
        slotDate,
        slots: timeSlots
      })
    }

    return days
  }, [docInfo, activeSlotsBooked])

  // Keep selectedSlotRef updated so live sync can notify if the user's highlighted slot gets claimed
  useEffect(() => {
    selectedSlotRef.current = {
      slotDate: docSlots[slotIndex]?.slotDate || '',
      slotTime
    }
  }, [docSlots, slotIndex, slotTime])

  // Reset local selection when switching doctors
  useEffect(() => {
    setLiveSlotsData(null)
    lastSlotsSignatureRef.current = ''
    hasAutoSelectedDayRef.current = false
    setSlotIndex(0)
    setSlotTime('')
  }, [docId])

  // Auto-select the first day with free slots once on initial load if today has none left
  useEffect(() => {
    if (hasAutoSelectedDayRef.current || docSlots.length === 0) return
    hasAutoSelectedDayRef.current = true
    if (docSlots[0]?.slots.length === 0) {
      const firstOpenDay = docSlots.findIndex(day => day.slots.length > 0)
      if (firstOpenDay !== -1) {
        setSlotIndex(firstOpenDay)
      }
    }
  }, [docSlots])

  const syncLiveSlots = useCallback(async (notifyIfSelectedTaken = true) => {
    if (!docId || !backendUrl) return
    try {
      const { data } = await axios.get(`${backendUrl}/api/doctor/slots/${docId}`)
      if (!data.success) return

      const nextPayload = {
        available: data.available,
        slots_booked: data.slots_booked || {}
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
      // Silent background sync: ignore transient network errors during polling
    }
  }, [backendUrl, docId])

  // Fetch immediately on open, on window focus/tab visibility, and poll while active
  useEffect(() => {
    if (!docId) return

    syncLiveSlots(false)

    const handleFocusOrVisible = () => {
      if (document.visibilityState === 'visible') {
        syncLiveSlots(true)
      }
    }

    const intervalId = setInterval(() => {
      if (document.visibilityState === 'visible') {
        syncLiveSlots(true)
      }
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
        // Optimistically remove booked slot immediately and refresh shared doctors data
        setLiveSlotsData((prev) => {
          const base = prev || { available: docInfo?.available ?? true, slots_booked: docInfo?.slots_booked || {} }
          const existingDaySlots = base.slots_booked[slotDate] || []
          const next = {
            ...base,
            slots_booked: {
              ...base.slots_booked,
              [slotDate]: [...existingDaySlots, slotTime]
            }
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
      <div className='py-16 text-center text-gray-500 text-sm'>
        {slowLoading ? 'Loading doctor details... (waking up backend server, this can take up to a minute)' : 'Loading doctor details...'}
      </div>
    )
  }

  if (doctorsError) {
    return (
      <div className='py-16 flex flex-col items-center gap-3 text-center'>
        <p className='text-red-500 text-sm'>Unable to load doctor details ({doctorsError}).</p>
        <button onClick={() => getDoctorsData()} className='px-5 py-2 text-sm border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-colors'>
          Retry
        </button>
      </div>
    )
  }

  const currentDaySlots = docSlots[slotIndex]?.slots || []

  return docInfo ? (
    <div>
      {/* ---------- Doctor Details ----------- */}
      <div className='flex flex-col sm:flex-row gap-4 animate-card-enter'>
        <div>
          <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt={docInfo.name} />
        </div>

        <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
            {docInfo.name}
            <img className='w-5' src={assets.verified_icon} alt="" />
          </p>
          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
          </div>

          <div>
            <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>
              About <img src={assets.info_icon} alt="" />
            </p>
            <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
          </div>

          <p className='text-gray-500 font-medium mt-4'>
            Appointment fee: <span className='text-gray-600'>{currencySymbol}{docInfo.fees}</span>
          </p>
        </div>
      </div>

      {/* ---------- Booking Slots ----------- */}
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700 animate-card-enter'>
        <div className='flex items-center gap-3'>
          <p>Booking slots</p>
          <span className='inline-flex items-center gap-1.5 text-xs font-normal text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full'>
            <span className='w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse'></span>
            Live availability ({currentDaySlots.length} free)
          </span>
        </div>

        {activeAvailability === false ? (
          <div className='mt-4 p-4 border border-gray-200 rounded-lg bg-gray-50 text-sm text-gray-600'>
            This doctor is currently marked unavailable for new appointments.
          </div>
        ) : (
          <>
            <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4 py-2'>
              {docSlots.map((day, index) => {
                const hasSlots = day.slots.length > 0
                const isSelected = slotIndex === index
                return (
                  <button
                    type='button'
                    key={day.slotDate}
                    onClick={() => {
                      setSlotIndex(index)
                      setSlotTime('')
                    }}
                    className={`text-center py-5 min-w-16 rounded-full cursor-pointer select-none transition-all duration-150 ease-out hover:scale-105 active:scale-95 ${
                      isSelected
                        ? 'bg-primary text-white shadow-sm'
                        : hasSlots
                          ? 'border border-gray-200 hover:border-[#5f6fff] hover:bg-[#f0f4ff]'
                          : 'border border-gray-200 text-gray-300 bg-gray-50'
                    }`}
                  >
                    <p>{DAYS_OF_WEEK[day.date.getDay()]}</p>
                    <p>{day.date.getDate()}</p>
                  </button>
                )
              })}
            </div>

            <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4 py-2'>
              {currentDaySlots.length === 0 ? (
                <p className='text-sm text-gray-500 font-normal'>No free slots available for this day. Please choose another date.</p>
              ) : (
                currentDaySlots.map((item) => (
                  <button
                    type='button'
                    key={item.time}
                    onClick={() => setSlotTime(item.time)}
                    className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer select-none transition-all duration-150 ease-out hover:scale-105 active:scale-95 ${
                      item.time === slotTime
                        ? 'bg-primary text-white shadow-sm font-normal'
                        : 'text-gray-600 border border-gray-300 hover:border-[#5f6fff] hover:bg-[#f0f4ff] hover:text-gray-900'
                    }`}
                  >
                    {item.time}
                  </button>
                ))
              )}
            </div>

            <button
              type='button'
              disabled={isBooking || currentDaySlots.length === 0}
              onClick={bookAppointment}
              className={`bg-primary text-white text-sm font-light px-14 py-3 rounded-full mt-6 transition-all duration-200 ease-out ${
                isBooking || currentDaySlots.length === 0
                  ? 'opacity-60 cursor-not-allowed'
                  : 'cursor-pointer hover:scale-105 hover:shadow-md active:scale-95'
              }`}
            >
              {isBooking ? 'Booking...' : 'Book an appointment'}
            </button>
          </>
        )}
      </div>

      {/* ---------- Related Doctors ----------- */}
      <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
    </div>
  ) : <div className='py-16 text-center text-gray-500 text-sm'>Doctor not found.</div>
}

export default Appointment
