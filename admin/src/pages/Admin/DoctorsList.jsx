import { useContext, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Pencil, Camera, X, Check } from 'lucide-react'
import { AdminContext } from '../../context/AdminContext'

const SPECIALITIES = [
  'General physician',
  'Gynecologist',
  'Dermatologist',
  'Pediatricians',
  'Neurologist',
  'Gastroenterologist',
  'Cardiologist',
]

const BASE_EXPERIENCE_OPTIONS = [
  '1 Year',
  '2 Years',
  '3 Years',
  '4 Years',
  '5 Years',
  '6 Years',
  '7 Years',
  '8 Years',
  '9 Years',
  '10 Years',
  '12 Years',
  '15 Years',
]

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability, updateDoctor } = useContext(AdminContext)

  const [editingDoctor, setEditingDoctor] = useState(null)
  const [formState, setFormState] = useState({
    name: '',
    degree: '',
    speciality: 'General physician',
    experience: '1 Year',
    about: '',
  })
  const [newImage, setNewImage] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (aToken) {
      getAllDoctors()
    }
  }, [aToken])

  useEffect(() => {
    if (!newImage) return undefined
    const objectUrl = URL.createObjectURL(newImage)
    setPreviewUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [newImage])

  const openEditModal = (doc) => {
    setEditingDoctor(doc)
    setFormState({
      name: doc.name || '',
      degree: doc.degree || '',
      speciality: doc.speciality || 'General physician',
      experience: doc.experience || '1 Year',
      about: doc.about || '',
    })
    setNewImage(null)
    setPreviewUrl(doc.image || '')
  }

  const closeEditModal = () => {
    if (saving) return
    setEditingDoctor(null)
    setNewImage(null)
    setPreviewUrl('')
  }

  const handleSave = async (event) => {
    event.preventDefault()
    if (!editingDoctor) return
    setSaving(true)

    try {
      const formData = new FormData()
      formData.append('docId', editingDoctor._id)
      formData.append('name', formState.name.trim())
      formData.append('degree', formState.degree.trim())
      formData.append('speciality', formState.speciality.trim())
      formData.append('experience', formState.experience.trim())
      formData.append('about', formState.about.trim())
      if (newImage) {
        formData.append('image', newImage)
      }

      const ok = await updateDoctor(formData)
      if (ok) {
        setEditingDoctor(null)
        setNewImage(null)
        setPreviewUrl('')
      }
    } finally {
      setSaving(false)
    }
  }

  const specialityOptions =
    editingDoctor && formState.speciality && !SPECIALITIES.includes(formState.speciality)
      ? [formState.speciality, ...SPECIALITIES]
      : SPECIALITIES

  const experienceOptions =
    editingDoctor && formState.experience && !BASE_EXPERIENCE_OPTIONS.includes(formState.experience)
      ? [formState.experience, ...BASE_EXPERIENCE_OPTIONS]
      : BASE_EXPERIENCE_OPTIONS

  const inputClass =
    'w-full bg-[#FBF8F3] border border-[#DDD4C4] rounded-xl px-3.5 py-2.5 text-sm text-[#162421] placeholder:text-[#9DA5A2] focus:bg-white focus:border-[#0F4C45] outline-none transition-colors'
  const labelClass = 'block font-mono text-[10px] uppercase tracking-[0.15em] text-[#52645F] mb-1.5'

  return (
    <div className="p-5 sm:p-8 max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E05A47] mb-1.5">Medical Roster</p>
          <h1 className="font-editorial text-3xl font-medium text-[#162421]">
            All <em className="italic text-[#0F4C45]">physicians.</em>
          </h1>
          <p className="text-xs text-[#52645F] mt-1">
            Update verified credentials, portraits, descriptions, or pause availability.
          </p>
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
              <img
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                src={item.image}
                alt={item.name}
              />
              <button
                type="button"
                onClick={() => openEditModal(item)}
                aria-label={`Edit ${item.name}`}
                className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#FBF8F3]/95 hover:bg-[#0F4C45] text-[#0F4C45] hover:text-[#FBF8F3] border border-[#D1C7B6] hover:border-[#0F4C45] px-3 py-1.5 text-[11px] font-semibold shadow-sm transition-all"
              >
                <Pencil className="size-3" />
                <span>Edit</span>
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="font-editorial text-base font-medium text-[#162421] truncate">{item.name}</p>
                <p className="text-xs text-[#52645F] mt-0.5">{item.speciality}</p>
                <p className="font-mono text-[10px] text-[#7C8985] mt-1 truncate">
                  {item.degree} · {item.experience}
                </p>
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

      {/* Edit Physician Modal */}
      <AnimatePresence>
        {editingDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeEditModal}
            className="fixed inset-0 z-50 bg-[#0E2E2A]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.form
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSave}
              className="relative w-full max-w-2xl rounded-[2rem] border border-[#E4DDD0] bg-white shadow-2xl overflow-hidden my-auto"
            >
              {/* Header */}
              <div className="px-6 sm:px-8 py-5 bg-[#FBF8F3] border-b border-[#E4DDD0] flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E05A47]">
                    Edit Physician Record
                  </p>
                  <h2 className="font-editorial text-2xl font-medium text-[#162421] leading-tight mt-0.5">
                    {editingDoctor.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeEditModal}
                  aria-label="Close modal"
                  className="size-9 rounded-full border border-[#D1C7B6] bg-white hover:bg-[#F3EDE3] flex items-center justify-center text-[#52645F] transition"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5 max-h-[75vh] overflow-y-auto">
                {/* Photo Upload */}
                <div className="flex items-center gap-5 pb-5 border-b border-[#EFE8DC]">
                  <label htmlFor="edit-doc-img" className="relative cursor-pointer group shrink-0">
                    <div className="size-20 overflow-hidden rounded-t-full rounded-b-2xl bg-[#0F4C45] pt-2 px-1 border-2 border-[#E4DDD0]">
                      <img
                        src={previewUrl || editingDoctor.image}
                        alt={formState.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <span className="absolute -bottom-1 -right-1 size-7 rounded-full bg-[#0F4C45] group-hover:bg-[#E05A47] text-[#FBF8F3] flex items-center justify-center shadow transition">
                      <Camera className="size-3.5" />
                    </span>
                  </label>
                  <input
                    id="edit-doc-img"
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) setNewImage(file)
                    }}
                  />
                  <div>
                    <p className="font-editorial text-base text-[#162421]">Physician portrait</p>
                    <p className="text-xs text-[#52645F] mt-0.5">
                      {newImage ? `Selected: ${newImage.name}` : 'Click the portrait to upload a new photo (optional).'}
                    </p>
                  </div>
                </div>

                {/* Fields */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Degree</label>
                    <input
                      type="text"
                      value={formState.degree}
                      onChange={(e) => setFormState((prev) => ({ ...prev, degree: e.target.value }))}
                      className={inputClass}
                      placeholder="e.g. MBBS, MD"
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Speciality</label>
                    <select
                      value={formState.speciality}
                      onChange={(e) => setFormState((prev) => ({ ...prev, speciality: e.target.value }))}
                      className={inputClass}
                      required
                    >
                      {specialityOptions.map((sp) => (
                        <option key={sp} value={sp}>{sp}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Experience</label>
                    <select
                      value={formState.experience}
                      onChange={(e) => setFormState((prev) => ({ ...prev, experience: e.target.value }))}
                      className={inputClass}
                      required
                    >
                      {experienceOptions.map((exp) => (
                        <option key={exp} value={exp}>{exp}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#52645F]">
                      Description (About)
                    </label>
                    <span className="font-mono text-[10px] text-[#7C8985] tabular-nums">
                      {formState.about.length} chars
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={formState.about}
                    onChange={(e) => setFormState((prev) => ({ ...prev, about: e.target.value }))}
                    className={`${inputClass} resize-none leading-relaxed`}
                    placeholder="Write an accurate, reassuring bio matching this physician's name and speciality..."
                    required
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 sm:px-8 py-4 bg-[#FBF8F3] border-t border-[#E4DDD0] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={saving}
                  className="rounded-full border border-[#D1C7B6] bg-white hover:bg-[#F3EDE3] px-5 py-2.5 text-xs font-semibold text-[#52645F] transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#0B3530] px-6 py-2.5 text-xs font-semibold text-[#FBF8F3] shadow-sm transition active:scale-95 disabled:opacity-60"
                >
                  <Check className="size-3.5 text-[#F29C8F]" />
                  <span>{saving ? 'Saving...' : 'Save changes'}</span>
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default DoctorsList
