import { useContext, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Camera, ArrowRight } from 'lucide-react'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [experience, setExperience] = useState('1 Year')
  const [fees, setFees] = useState('')
  const [about, setAbout] = useState('')
  const [speciality, setSpeciality] = useState('General physician')
  const [degree, setDegree] = useState('')
  const [address1, setAddress1] = useState('')
  const [address2, setAddress2] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const { backendUrl, aToken } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      if (!docImg) {
        return toast.error('Image Not Selected')
      }
      setSubmitting(true)

      const formData = new FormData()
      formData.append('image', docImg)
      formData.append('name', name)
      formData.append('email', email)
      formData.append('password', password)
      formData.append('experience', experience)
      formData.append('fees', Number(fees))
      formData.append('about', about)
      formData.append('speciality', speciality)
      formData.append('degree', degree)
      formData.append('address', JSON.stringify({ line1: address1, line2: address2 }))

      formData.forEach((value, key) => {
        console.log(`${key} : ${value}`)
      })

      const { data } = await axios.post(backendUrl + '/api/admin/add-doctor', formData, { headers: { aToken } })

      if (data.success) {
        toast.success(data.message)
        setDocImg(false)
        setName('')
        setPassword('')
        setEmail('')
        setFees('')
        setAbout('')
        setDegree('')
        setAddress1('')
        setAddress2('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
      console.log(error)
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full bg-[#FBF8F3] border border-[#DDD4C4] rounded-xl px-3.5 py-2.5 text-sm text-[#162421] placeholder:text-[#9DA5A2] focus:bg-white focus:border-[#0F4C45] outline-none transition-colors'
  const labelClass = 'block font-mono text-[10px] uppercase tracking-[0.15em] text-[#52645F] mb-1.5'

  return (
    <form onSubmit={onSubmitHandler} className="p-5 sm:p-8 w-full max-w-5xl space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E05A47] mb-1.5">Onboarding</p>
        <h1 className="font-editorial text-3xl font-medium text-[#162421]">
          Add a <em className="italic text-[#0F4C45]">physician.</em>
        </h1>
      </div>

      <div className="bg-white px-6 sm:px-9 py-8 border border-[#E4DDD0] rounded-3xl shadow-sm">
        <div className="flex items-center gap-5 pb-7 mb-7 border-b border-[#EFE8DC]">
          <label htmlFor="doc-img" className="relative cursor-pointer group">
            <img
              className="size-20 rounded-full object-cover bg-[#EEF5F1] border-2 border-[#CFE0D6]"
              src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
              alt="Doctor preview"
            />
            <span className="absolute bottom-0 right-0 size-7 rounded-full bg-[#0F4C45] group-hover:bg-[#E05A47] text-[#FBF8F3] flex items-center justify-center shadow-sm transition">
              <Camera className="size-3.5" />
            </span>
          </label>
          <input onChange={(e) => setDocImg(e.target.files[0])} type="file" id="doc-img" hidden />
          <div>
            <p className="font-editorial text-lg text-[#162421]">Upload portrait</p>
            <p className="text-xs text-[#52645F] mt-0.5">Clear headshot framed cleanly in the patient directory.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Doctor Name</label>
              <input onChange={(e) => setName(e.target.value)} value={name} className={inputClass} type="text" placeholder="Dr. Full Name" required />
            </div>
            <div>
              <label className={labelClass}>Doctor Email</label>
              <input onChange={(e) => setEmail(e.target.value)} value={email} className={inputClass} type="email" placeholder="doctor@healix.com" required />
            </div>
            <div>
              <label className={labelClass}>Doctor Password</label>
              <input onChange={(e) => setPassword(e.target.value)} value={password} className={inputClass} type="password" placeholder="Set login password" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Experience</label>
                <select onChange={(e) => setExperience(e.target.value)} value={experience} className={inputClass}>
                  {Array.from({ length: 10 }, (_, i) => `${i + 1} Year`).map((yr) => (
                    <option key={yr} value={yr}>{yr}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Fee</label>
                <input onChange={(e) => setFees(e.target.value)} value={fees} className={inputClass} type="number" placeholder="500" required />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className={labelClass}>Speciality</label>
              <select onChange={(e) => setSpeciality(e.target.value)} value={speciality} className={inputClass}>
                <option value="General physician">General physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatricians">Pediatricians</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
                <option value="Cardiologist">Cardiologist</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Education / Degree</label>
              <input onChange={(e) => setDegree(e.target.value)} value={degree} className={inputClass} type="text" placeholder="MBBS, MD" required />
            </div>
            <div className="space-y-2.5">
              <label className={labelClass}>Clinic Address</label>
              <input onChange={(e) => setAddress1(e.target.value)} value={address1} className={inputClass} type="text" placeholder="Address line 1" required />
              <input onChange={(e) => setAddress2(e.target.value)} value={address2} className={inputClass} type="text" placeholder="Address line 2" required />
            </div>
          </div>
        </div>

        <div className="mt-5">
          <label className={labelClass}>About Doctor</label>
          <textarea
            onChange={(e) => setAbout(e.target.value)}
            value={about}
            className={`${inputClass} resize-none`}
            placeholder="Share a concise overview of expertise and patient care philosophy..."
            rows={4}
            required
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#0B3530] px-9 py-3.5 text-sm font-semibold text-[#FBF8F3] shadow-md transition-all active:scale-95 disabled:opacity-60"
        >
          <span>{submitting ? 'Adding physician...' : 'Add physician to roster'}</span>
          {!submitting && <ArrowRight className="size-4 text-[#F29C8F] transition-transform group-hover:translate-x-1" />}
        </button>
      </div>
    </form>
  )
}

export default AddDoctor
