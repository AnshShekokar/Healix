import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Pencil, Check } from 'lucide-react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'

const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getProfileData, backendUrl } = useContext(DoctorContext)
  const { currency } = useContext(AppContext)

  const [isEdit, setIsEdit] = useState(false)

  const updateProfile = async () => {
    try {
      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available,
      }
      const { data } = await axios.post(backendUrl + '/api/doctor/update-profile', updateData, { headers: { dToken } })

      if (data.success) {
        toast.success(data.message)
        setIsEdit(false)
        getProfileData()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (dToken) {
      getProfileData()
    }
  }, [dToken])

  return (
    profileData && (
      <div className="p-5 sm:p-8 max-w-4xl space-y-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C84735] mb-1.5">Physician Record</p>
          <h1 className="font-editorial text-3xl font-medium text-[#162421]">
            My <em className="italic text-[#0F4C45]">profile.</em>
          </h1>
        </div>

        <div className="rounded-[2rem] border border-[#E4DDD0] bg-white p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-start shadow-sm">
          <div className="md:col-span-4 flex justify-center">
            <div className="w-full max-w-[230px] overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-[#0F4C45] pt-5 px-3 border-2 border-[#F6F2EB] shadow-md">
              <img className="w-full h-auto object-cover object-top" src={profileData.image} alt={profileData.name} />
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-editorial text-3xl font-medium text-[#162421]">{profileData.name}</h2>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                  profileData.available
                    ? 'bg-[#EEF5F1] border-[#2F7A5E]/30 text-[#2F7A5E]'
                    : 'bg-[#F3EDE3] border-[#D1C7B6] text-[#52645F]'
                }`}
              >
                {profileData.available ? 'Available' : 'Paused'}
              </span>
            </div>
            <p className="text-sm text-[#E05A47] font-medium mt-1">
              {profileData.degree} · {profileData.speciality} · <span className="font-mono text-xs text-[#52645F]">{profileData.experience}</span>
            </p>
            <p className="mt-4 text-sm text-[#52645F] leading-relaxed">{profileData.about}</p>

            <div className="mt-6 pt-5 border-t border-[#EFE8DC] space-y-4 text-sm">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#52645F] w-24">Fee</span>
                {isEdit ? (
                  <input
                    type="number"
                    className="bg-[#FBF8F3] border border-[#D1C7B6] rounded-xl px-3 py-1.5 text-sm font-mono w-32 focus:outline-none focus:border-[#0F4C45]"
                    onChange={(e) => setProfileData((prev) => ({ ...prev, fees: e.target.value }))}
                    value={profileData.fees}
                  />
                ) : (
                  <span className="font-editorial text-2xl font-medium text-[#0F4C45] tabular-nums">{currency}{profileData.fees}</span>
                )}
              </div>

              <div className="flex items-start gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#52645F] w-24 mt-1">Address</span>
                {isEdit ? (
                  <div className="space-y-2 flex-1 max-w-sm">
                    <input
                      type="text"
                      className="w-full bg-[#FBF8F3] border border-[#D1C7B6] rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-[#0F4C45]"
                      onChange={(e) => setProfileData((prev) => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))}
                      value={profileData.address.line1}
                    />
                    <input
                      type="text"
                      className="w-full bg-[#FBF8F3] border border-[#D1C7B6] rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-[#0F4C45]"
                      onChange={(e) => setProfileData((prev) => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))}
                      value={profileData.address.line2}
                    />
                  </div>
                ) : (
                  <p className="text-[#52645F]">
                    {profileData.address.line1}
                    <br />
                    {profileData.address.line2}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-4 pt-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#52645F] w-24">Status</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={profileData.available}
                  disabled={!isEdit}
                  onClick={() => isEdit && setProfileData((prev) => ({ ...prev, available: !prev.available }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    profileData.available ? 'bg-[#2F7A5E]' : 'bg-[#D6CEC0]'
                  } ${!isEdit ? 'opacity-70 cursor-default' : ''}`}
                >
                  <span
                    className={`inline-block size-4 transform rounded-full bg-white shadow transition-transform ${
                      profileData.available ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className="text-xs font-medium text-[#52645F]">
                  {isEdit ? 'Toggle availability' : profileData.available ? 'Accepting bookings' : 'Paused'}
                </span>
              </div>
            </div>

            <div className="mt-7">
              {isEdit ? (
                <button
                  onClick={updateProfile}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2F7A5E] hover:bg-[#25634C] text-white px-7 py-2.5 text-sm font-semibold transition active:scale-95"
                >
                  <Check className="size-4" /> Save changes
                </button>
              ) : (
                <button
                  onClick={() => setIsEdit(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#0B3530] text-[#FBF8F3] px-7 py-2.5 text-sm font-semibold transition active:scale-95"
                >
                  <Pencil className="size-4 text-[#F29C8F]" /> Edit profile
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  )
}

export default DoctorProfile
