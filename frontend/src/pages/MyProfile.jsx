import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Pencil, Check, Camera } from 'lucide-react'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'

const MyProfile = () => {
  const { userData, setUserData, token, backendUrl, loadUserProfileData } = useContext(AppContext)
  const navigate = useNavigate()

  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)

  useEffect(() => {
    if (!token) {
      navigate('/login')
    }
  }, [token, navigate])

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData()
      formData.append('name', userData.name)
      formData.append('phone', userData.phone)
      formData.append('address', JSON.stringify(userData.address))
      formData.append('gender', userData.gender)
      formData.append('dob', userData.dob)
      image && formData.append('image', image)

      const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { headers: { token } })

      if (data.success) {
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return userData ? (
    <div className="bg-[#FBF8F3] min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E05A47] mb-2">Patient Record</p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#162421] mb-8">
          Personal <em className="italic text-[#0F4C45]">profile.</em>
        </h1>

        <div className="rounded-[2rem] border border-[#E4DDD0] bg-white p-7 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 pb-8 border-b border-[#EFE8DC]">
            {isEdit ? (
              <label htmlFor="image" className="relative cursor-pointer group">
                <img
                  className="w-28 h-28 rounded-full object-cover ring-4 ring-[#EEF5F1] border border-[#D1C7B6]"
                  src={image ? URL.createObjectURL(image) : (userData.image && userData.image.startsWith('http') ? userData.image : assets.upload_area)}
                  alt=""
                />
                <span className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-[#0F4C45] text-[#FBF8F3] flex items-center justify-center shadow-md group-hover:bg-[#E05A47] transition">
                  <Camera className="w-4 h-4" />
                </span>
                <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
              </label>
            ) : (
              <img
                className="w-28 h-28 rounded-full object-cover ring-4 ring-[#EEF5F1] border border-[#D1C7B6]"
                src={userData.image && userData.image.startsWith('http') ? userData.image : assets.upload_area}
                alt={userData.name}
              />
            )}

            <div className="flex-1 text-center sm:text-left">
              {isEdit ? (
                <input
                  className="font-editorial text-3xl font-medium text-[#162421] bg-[#FBF8F3] border border-[#D1C7B6] rounded-xl px-3 py-1.5 w-full focus:outline-none focus:border-[#0F4C45]"
                  type="text"
                  value={userData.name}
                  onChange={(e) => setUserData((prev) => ({ ...prev, name: e.target.value }))}
                />
              ) : (
                <h2 className="font-editorial text-3xl font-medium text-[#162421]">{userData.name}</h2>
              )}
              <p className="text-xs font-mono text-[#52645F] mt-1">{userData.email}</p>
            </div>
          </div>

          <div className="py-7 border-b border-[#EFE8DC]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#52645F] mb-4">Contact Details</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-4 text-sm">
              <p className="font-semibold text-[#162421]">Phone</p>
              <div className="sm:col-span-2">
                {isEdit ? (
                  <input
                    className="w-full max-w-xs bg-[#FBF8F3] border border-[#D1C7B6] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#0F4C45]"
                    type="text"
                    value={userData.phone}
                    onChange={(e) => setUserData((prev) => ({ ...prev, phone: e.target.value }))}
                  />
                ) : (
                  <p className="text-[#52645F] tabular-nums">{userData.phone}</p>
                )}
              </div>

              <p className="font-semibold text-[#162421]">Address</p>
              <div className="sm:col-span-2">
                {isEdit ? (
                  <div className="space-y-2 max-w-sm">
                    <input
                      className="w-full bg-[#FBF8F3] border border-[#D1C7B6] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#0F4C45]"
                      onChange={(e) => setUserData((prev) => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))}
                      value={userData.address.line1}
                      type="text"
                    />
                    <input
                      className="w-full bg-[#FBF8F3] border border-[#D1C7B6] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#0F4C45]"
                      onChange={(e) => setUserData((prev) => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))}
                      value={userData.address.line2}
                      type="text"
                    />
                  </div>
                ) : (
                  <p className="text-[#52645F]">
                    {userData.address.line1}
                    <br />
                    {userData.address.line2}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="py-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#52645F] mb-4">Basic Details</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-4 text-sm">
              <p className="font-semibold text-[#162421]">Gender</p>
              <div className="sm:col-span-2">
                {isEdit ? (
                  <select
                    className="bg-[#FBF8F3] border border-[#D1C7B6] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#0F4C45]"
                    onChange={(e) => setUserData((prev) => ({ ...prev, gender: e.target.value }))}
                    value={userData.gender}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                ) : (
                  <p className="text-[#52645F]">{userData.gender}</p>
                )}
              </div>

              <p className="font-semibold text-[#162421]">Birthday</p>
              <div className="sm:col-span-2">
                {isEdit ? (
                  <input
                    className="bg-[#FBF8F3] border border-[#D1C7B6] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#0F4C45]"
                    type="date"
                    onChange={(e) => setUserData((prev) => ({ ...prev, dob: e.target.value }))}
                    value={userData.dob}
                  />
                ) : (
                  <p className="text-[#52645F] tabular-nums">{userData.dob}</p>
                )}
              </div>
            </div>
          </div>

          <div className="pt-2">
            {isEdit ? (
              <button
                onClick={updateUserProfileData}
                className="inline-flex items-center gap-2 rounded-full bg-[#2F7A5E] hover:bg-[#25634C] text-white px-8 py-3 text-sm font-semibold transition active:scale-95"
              >
                <Check className="w-4 h-4" /> Save information
              </button>
            ) : (
              <button
                onClick={() => setIsEdit(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F4C45] hover:bg-[#0B3934] text-[#FBF8F3] px-8 py-3 text-sm font-semibold transition active:scale-95"
              >
                <Pencil className="w-4 h-4 text-[#F29C8F]" /> Edit profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  ) : null
}

export default MyProfile
