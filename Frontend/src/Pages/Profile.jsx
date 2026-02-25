import React, { useState, useRef, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FaCamera, FaEnvelope, FaMapMarkerAlt, FaPhone, FaUser, FaPen, FaSave } from 'react-icons/fa'
import axios from 'axios'
import { serverUrl } from '../main.jsx'
import { setUserData } from '../redux/user.Slice'

function Profile() {
  const { userData } = useSelector((state) => state.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const imageRef = useRef(null)

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    location: '',
    bio: ''
  })

  const [saving, setSaving] = useState(false)
  const [backendImage, setBackendImage] = useState(null)
  const [frontendImage, setFrontendImage] = useState(null)

  // Sync formData with userData when userData changes
  useEffect(() => {
    if (userData) {
      setFormData({
        fullName: userData.name || '',
        username: userData.username || '',
        email: userData.email || '',
        phone: userData.phone || '',
        location: userData.location || '',
        bio: userData.bio || ''
      })
    }
  }, [userData])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert("Please select an image file (PNG, JPG, etc.)");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("File is too large! Maximum size is 5MB.");
        return;
      }
      setBackendImage(file)
      setFrontendImage(URL.createObjectURL(file))
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const uploadFormData = new FormData()
      uploadFormData.append('name', formData.fullName)
      uploadFormData.append('username', formData.username)
      uploadFormData.append('email', formData.email)
      uploadFormData.append('phone', formData.phone)
      uploadFormData.append('location', formData.location)
      uploadFormData.append('bio', formData.bio)

      if (backendImage) {
        uploadFormData.append('profilePic', backendImage)
      }

      const result = await axios.put(`${serverUrl}/api/user/profile`, uploadFormData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data'

        }
      })

      setSaving(false)
      dispatch(setUserData(result.data.user || result.data))
      console.log('Profile updated:', result.data)
      alert("Profile updated successfully!")
      navigate('/')
    } catch (error) {
      setSaving(false)
      console.error('Error updating profile:', error);
      alert(error.response?.data?.message || "Failed to update profile.")
    }
  }

  const handleProfilePictureClick = () => {
    imageRef.current.click()
  }

  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-[#050505] text-white selection:bg-indigo-500/30 overflow-hidden relative py-10'>
      <input type="file" accept='image/*' ref={imageRef} onChange={handleImageChange} hidden />
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/20 rounded-full blur-[140px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/20 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100 contrast-150 pointer-events-none"></div>
      <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(#ffffff03 1px, transparent 1px), linear-gradient(90deg, #ffffff03 1px, transparent 1px)`, backgroundSize: '40px 40px' }}></div>

      <div className='w-full max-w-4xl px-4 relative z-10'>

        {/* --- MAIN CARD --- */}
        <div className='bg-[#0a0a0a]/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group'>

          <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700"></div>

          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-10 items-start">

            {/* Left Side: Photo & Quick Actions */}
            <div className="flex flex-col items-center gap-6 w-full md:w-auto">
              <div className="relative group/avatar cursor-pointer">
                <div className="absolute -inset-1 bg-linear-to-br from-indigo-500 to-purple-500 rounded-full opacity-70 blur group-hover/avatar:opacity-100 transition duration-500"></div>
                <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-[#0a0a0a] shadow-2xl" onClick={() => imageRef.current.click()}>
                  <img src={frontendImage || userData?.profilePic} alt="Profile" className="w-full h-full object-cover transform transition-transform duration-500 group-hover/avatar:scale-110" />
                </div>
                <button type="button" onClick={handleProfilePictureClick} className="absolute bottom-2 right-2 p-3 bg-white text-black rounded-full shadow-lg hover:bg-gray-200 transition-colors z-20">
                  <FaCamera size={14} />
                </button>
              </div>

              <div className="text-center w-full">
                <h2 className="text-2xl font-bold tracking-tight text-white mb-1">{formData.fullName}</h2>
                <p className="text-indigo-400 font-medium text-sm">@{formData.username}</p>
              </div>
            </div>

            {/* Right Side: Form Fields */}
            <div className="flex-1 w-full space-y-6">

              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <h3 className="text-xl font-semibold text-white/90 flex items-center gap-3">
                  <FaUser className="text-indigo-400" />
                  Edit Profile
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1">Full Name</label>
                  <div className="relative group/input">
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-white/3 border border-white/10 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all text-gray-200 placeholder:text-gray-600"
                    />
                  </div>
                </div>

                {/* Username */}
                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1">Username</label>
                  <div className="relative group/input">
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      className="w-full bg-white/3 border border-white/10 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all text-gray-200 placeholder:text-gray-600"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1">Email</label>
                  <div className="relative group/input">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-indigo-400 transition-colors">
                      <FaEnvelope size={14} />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white/3 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all text-gray-200 placeholder:text-gray-600"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1">Phone</label>
                  <div className="relative group/input">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-indigo-400 transition-colors">
                      <FaPhone size={14} />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-white/3 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all text-gray-200 placeholder:text-gray-600"
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1">Location</label>
                  <div className="relative group/input">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-indigo-400 transition-colors">
                      <FaMapMarkerAlt size={14} />
                    </div>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full bg-white/3 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all text-gray-200 placeholder:text-gray-600"
                    />
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1">Bio</label>
                <textarea
                  name="bio"
                  rows="4"
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full bg-white/3 border border-white/10 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all text-gray-200 placeholder:text-gray-600 resize-none"
                ></textarea>
              </div>

              {/* Save Button */}
              <div className="pt-4 flex justify-end">
                <button type="submit" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] transition-all active:scale-95">
                  <FaSave />
                  {saving ? 'Saving...' : 'Save Changes'}

                </button>
              </div>

            </div>

          </form>
        </div>

        <p className='text-center mt-8 text-[10px] text-gray-600 uppercase tracking-widest font-medium'>
          Member since 2026
        </p>

      </div>
    </div>
  )
}

export default Profile
