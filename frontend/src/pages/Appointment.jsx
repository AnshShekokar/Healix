import React, { useContext, useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { animate, createTimeline } from 'animejs'

const Appointment = () => {

  const { docId } = useParams()
  const { doctors, doctorsLoading, slowLoading, doctorsError, getDoctorsData, currencySymbol, backendUrl, token } = useContext(AppContext)
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const navigate = useNavigate()

  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')

  const imageRef = useRef(null)
  const infoRef = useRef(null)
  const slotsRef = useRef(null)

  const fetchDocInfo = async () => {
    const docInfo = doctors.find(doc => doc._id === docId)
    setDocInfo(docInfo)
  }

  const getAvailableSlots = async () => {

    setDocSlots([])

    // getting current date
    let today = new Date()

    for (let i = 0; i < 7; i++) {

      // getting date with index
      let currentDate = new Date(today)
      currentDate.setDate(today.getDate() + i)

      // setting end time of the date with index
      let endTime = new Date()
      endTime.setDate(today.getDate() + i)
      endTime.setHours(21, 0, 0, 0)

      // setting hours 
      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
      } else {
        currentDate.setHours(10)
        currentDate.setMinutes(0)
      }

      let timeSlots = []

      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

        let day = currentDate.getDate()
        let month = currentDate.getMonth() + 1
        let year = currentDate.getFullYear()

        const slotDate = day + "_" + month + "_" + year
        const slotTime = formattedTime

        // check if slot is available
        const isSlotAvailable = docInfo?.slots_booked?.[slotDate]?.includes(slotTime) ? false : true

        if (isSlotAvailable) {
          // add slot to array
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime
          })
        }

        // Increment current time by 30 minutes
        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }

      setDocSlots(prev => ([...prev, timeSlots]))

    }

  }

  const bookAppointment = async () => {
    if (!token) {
      toast.warn('Login to book appointment')
      return navigate('/login')
    }

    if (!docSlots[slotIndex] || docSlots[slotIndex].length === 0) {
      toast.warn('No slots available for selected date')
      return
    }
    if (!slotTime) {
      toast.warn('Please select a time slot')
      return
    }

    try {

      const date = docSlots[slotIndex][0].datetime

      let day = date.getDate()
      let month = date.getMonth() + 1
      let year = date.getFullYear()

      const slotDate = day + "_" + month + "_" + year

      const { data } = await axios.post(backendUrl + '/api/user/book-appointment', { docId, slotDate, slotTime }, { headers: { token } })
      if (data.success) {
        toast.success(data.message)
        getDoctorsData()
        navigate('/my-appointments')
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchDocInfo()
  }, [doctors, docId])

  useEffect(() => {
    if (docInfo) {
      getAvailableSlots()
    }
  }, [docInfo])

  useEffect(() => {
    if (docInfo) {
      if (imageRef.current) imageRef.current.style.opacity = '0'
      if (infoRef.current) infoRef.current.style.opacity = '0'
      if (slotsRef.current) slotsRef.current.style.opacity = '0'

      const tl = createTimeline({
        defaults: {
          easing: 'outExpo',
          duration: 900
        }
      })

      tl.add(imageRef.current, {
        scale: [0.96, 1],
        opacity: [0, 1]
      })
      .add(infoRef.current, {
        translateX: [35, 0],
        opacity: [0, 1]
      }, '-=750')
      .add(slotsRef.current, {
        translateY: [25, 0],
        opacity: [0, 1]
      }, '-=750')
    }
  }, [docInfo])

  const handleSlotMouseEnter = (e) => {
    animate(e.currentTarget, {
      scale: 1.05,
      duration: 250,
      easing: 'outQuad'
    })
  }

  const handleSlotMouseLeave = (e) => {
    animate(e.currentTarget, {
      scale: 1,
      duration: 250,
      easing: 'outQuad'
    })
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
        <button onClick={getDoctorsData} className='px-5 py-2 text-sm border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-colors'>
          Retry
        </button>
      </div>
    )
  }

  return docInfo ? (
    <div>
      {/* ---------- Doctor Details ----------- */}
      <div className='flex flex-col sm:flex-row gap-4'>
        <div ref={imageRef} className='opacity-0'>
          <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt="" />
        </div>

        <div ref={infoRef} className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0 opacity-0'>
          {/* ----- Doc Info : name, degree, experience ----- */}
          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
            {docInfo.name} 
            <img className='w-5' src={assets.verified_icon} alt="" />
          </p>
          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
          </div>

          {/* ----- Doc About ----- */}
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
      <div ref={slotsRef} className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700 opacity-0'>
        <p>Booking slots</p>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4 py-2'>
          {
            docSlots.length > 0 && docSlots.map((item, index) => (
              <div 
                onClick={() => setSlotIndex(index)} 
                onMouseEnter={handleSlotMouseEnter}
                onMouseLeave={handleSlotMouseLeave}
                className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-primary text-white' : 'border border-gray-200'}`} 
                key={index}
              >
                <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                <p>{item[0] && item[0].datetime.getDate()}</p>
              </div>
            ))
          }
        </div>

        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4 py-2'>
          {docSlots.length > 0 && docSlots[slotIndex].length === 0 && <p className='text-gray-500'>No slots available</p>}
          {docSlots.length > 0 && docSlots[slotIndex].map((item, index) => (
            <p 
              onClick={() => setSlotTime(item.time)} 
              onMouseEnter={handleSlotMouseEnter}
              onMouseLeave={handleSlotMouseLeave}
              className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-primary text-white' : 'text-gray-400 border border-gray-300'}`} 
              key={index}
            >
              {item.time}
            </p>
          ))}
        </div>

        <button onClick={bookAppointment} className='bg-primary text-white text-sm font-light px-14 py-3 rounded-full mt-6 hover:scale-105 transition-all duration-300'>Book an appointment</button>
      </div>

      {/* ---------- Related Doctors ----------- */}
      <RelatedDoctors docId={docId} speciality={docInfo.speciality} />

    </div>
  ) : <div className='py-16 text-center text-gray-500 text-sm'>Doctor not found.</div>
}

export default Appointment