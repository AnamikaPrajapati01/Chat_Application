import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaArrowRight, FaFingerprint, FaArrowUpRightDots } from 'react-icons/fa6'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/user.Slice'


import { serverUrl } from '../main.jsx'

function SignUp() {
  let navigate = useNavigate()
  let [showPassword, setShowPassword] = useState(false)
  let [userName, setUserName] = useState('')
  let [email, setEmail] = useState('')
  let [password, setPassword] = useState('')
  let dispatch = useDispatch()





  const handleSignUp = async (e) => {
    e.preventDefault()
    try {
      let result = await axios.post(`${serverUrl}/api/auth/signup`, {
        username: userName,
        email,
        password
      }, { withCredentials: true })
      dispatch(setUserData(result.data.user))
      navigate('/profile')
      setEmail('')
      setPassword('')
      setUserName('')
    } catch (error) {
      console.error('Error during sign up:', error);
    }
  }


  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-[#050505] text-white selection:bg-indigo-500/30 overflow-hidden relative'>

      {/* --- BACKGROUND ELEMENTS --- */}
      {/* Mesh Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/20 rounded-full blur-[140px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/20 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100 contrast-150 pointer-events-none"></div>
      <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(#ffffff03 1px, transparent 1px), linear-gradient(90deg, #ffffff03 1px, transparent 1px)`, backgroundSize: '40px 40px' }}></div>

      <div className='w-full max-w-110 px-6 relative z-10'>

        {/* --- CARD CONTAINER --- */}
        <div className='bg-[#0a0a0a]/40 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] p-6 lg:p-10 shadow-2xl relative overflow-hidden group animate-in fade-in zoom-in-95 duration-700'>

          {/* Subtle Internal Glow */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700"></div>

          {/* Logo & Header */}
          <div className='relative mb-8 lg:mb-12 flex flex-col items-center text-center'>
            <div className='w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6 shadow-inner'>
              <FaFingerprint className='text-3xl text-indigo-400' />
            </div>
            <h1 className='text-3xl font-bold tracking-tight text-white mb-2'>
              Join the <span className='text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400'>Elite.</span>
            </h1>
            <p className='text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]'>Create an account to access LinkMates</p>
          </div>

          {/* Form Fields */}
          <form className='space-y-6' onSubmit={handleSignUp}>
            {/* Username Input */}
            <div className='space-y-2'>
              <label className='text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1'>Username</label>
              <div className='relative group/input'>
                <div className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-indigo-400 transition-colors'>
                  <FaUser size={14} />
                </div>
                <input
                  type="text"
                  placeholder='Enter username'
                  className='w-full bg-white/3 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all placeholder:text-gray-600'
                  onChange={(e) => setUserName(e.target.value)} value={userName} />
              </div>
            </div>

            {/* Email Input */}
            <div className='space-y-2'>
              <label className='text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1'>Email</label>
              <div className='relative group/input'>
                <div className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-indigo-400 transition-colors'>
                  <FaEnvelope size={14} />
                </div>
                <input
                  type="email"
                  placeholder='you@example.com'
                  className='w-full bg-white/3 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all placeholder:text-gray-600'
                  onChange={(e) => setEmail(e.target.value)} value={email} />
              </div>
            </div>

            {/* Password Input */}
            <div className='space-y-2'>
              <label className='text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1'>Password</label>
              <div className='relative group/input'>
                <div className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-indigo-400 transition-colors'>
                  <FaLock size={14} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder='••••••••'
                  className='w-full bg-white/3 border border-white/10 rounded-2xl py-4 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all placeholder:text-gray-600'
                  onChange={(e) => setPassword(e.target.value)} value={password} />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors'
                >
                  {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
            </div>

            {/* Action Button */}
            <button className='w-full mt-4 bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-200 active:scale-[0.98] transition-all group/btn shadow-[0_0_20px_rgba(255,255,255,0.1)]'>
              Start Chatting
              <FaArrowRight size={14} className='group-hover/btn:translate-x-1 transition-transform' />
            </button>
          </form>

          {/* Footer */}
          <div className='mt-10 text-center border-t border-white/5 pt-8'>
            <p className='text-gray-400 text-sm'>
              Already a member?{' '}
              <button
                className='text-indigo-400 font-bold hover:text-indigo-300 transition-colors cursor-pointer'
                onClick={() => navigate('/login')}
              >
                Sign In
              </button>
            </p>
          </div>
        </div>

        {/* Aesthetic Detail: Legal Text */}
        <p className='text-center mt-8 text-[10px] text-gray-600 uppercase tracking-widest font-medium'>
          Secure encrypted communication &copy; 2026
        </p>
      </div>
    </div>
  )
}

export default SignUp
