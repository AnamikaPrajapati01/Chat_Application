import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaLock, FaEnvelope, FaEye, FaEyeSlash, FaArrowRight, FaShieldHalved } from 'react-icons/fa6'
import axios from 'axios'
import { serverUrl } from '../main.jsx'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/user.Slice'

function Login() {
  let navigate = useNavigate()
  let [showPassword, setShowPassword] = React.useState(false)
  let [email, setEmail] = useState('')
  let [password, setPassword] = useState('')
  let [error, setError] = useState('')
  let [loading, setLoading] = useState(false)
  let dispatch = useDispatch()

  const handlelogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    console.log("Attempting login for:", email);
    try {
      let result = await axios.post(`${serverUrl}/api/auth/login`, {
        email,
        password
      }, { withCredentials: true })

      console.log("Login result:", result.data);
      if (result.data.user) {
        dispatch(setUserData(result.data.user))
        navigate('/')
        setEmail('')
        setPassword('')
      } else {
        setError('Login failed: No user data received');
      }
    } catch (error) {
      console.error('Error during login:', error.response?.data?.message || error.message);
      const errorMsg = error.response?.data?.message || error.message || 'Login failed';
      setError(errorMsg);
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-[#050505] text-white selection:bg-indigo-500/30 overflow-hidden relative'>

      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/20 rounded-full blur-[140px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/20 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100 contrast-150 pointer-events-none"></div>
      <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(#ffffff03 1px, transparent 1px), linear-gradient(90deg, #ffffff03 1px, transparent 1px)`, backgroundSize: '40px 40px' }}></div>

      <div className='w-full max-w-[440px] px-6 relative z-10'>

        {/* --- CARD CONTAINER --- */}
        <div className='bg-[#0a0a0a]/40 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] p-6 lg:p-10 shadow-2xl relative overflow-hidden group animate-in fade-in zoom-in-95 duration-700'>

          <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700"></div>

          {/* Logo & Header */}
          <div className='relative mb-8 lg:mb-12 flex flex-col items-center text-center'>
            <div className='w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6 shadow-inner'>
              <FaShieldHalved className='text-3xl text-indigo-400' />
            </div>
            <h1 className='text-3xl font-bold tracking-tight text-white mb-2'>
              Welcome <span className='text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400'>Back.</span>
            </h1>
            <p className='text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]'>
              Secure Access to LinkMates
            </p>
          </div>

          {/* Error Message */}
          <div className='mb-6 h-4'>
            {error && (
              <div className='text-red-500 text-xs text-center font-medium animate-pulse'>
                *{error}
              </div>
            )}
          </div>

          {/* LOGIN FORM */}
          <form className='space-y-6' onSubmit={handlelogin}>
            <div className='space-y-2'>
              <label className='text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1'>Email Address</label>
              <div className='relative group/input'>
                <div className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-indigo-400 transition-colors'>
                  <FaEnvelope size={14} />
                </div>
                <input
                  type="email"
                  placeholder='you@example.com'
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className='w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all placeholder:text-gray-600'
                />
              </div>
            </div>

            <div className='space-y-2'>
              <label className='text-[11px] uppercase tracking-widest text-gray-400 font-bold ml-1'>Password</label>
              <div className='relative group/input'>
                <div className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-indigo-400 transition-colors'>
                  <FaLock size={14} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder='••••••••'
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className='w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all placeholder:text-gray-600'
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors'
                >
                  {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
            </div>

            <button
              disabled={loading}
              className='w-full mt-4 bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-200 active:scale-[0.98] transition-all group/btn shadow-[0_0_20px_rgba(255,255,255,0.1)] disabled:opacity-50'
            >
              {loading ? 'Processing...' : 'Sign In'}
              {!loading && <FaArrowRight size={14} className='group-hover/btn:translate-x-1 transition-transform' />}
            </button>
          </form>

          {/* Footer */}
          <div className='mt-10 text-center border-t border-white/5 pt-8'>
            <p className='text-gray-400 text-sm'>
              Not a member yet?{' '}
              <button
                className='text-indigo-400 font-bold hover:text-indigo-300 transition-colors cursor-pointer'
                onClick={() => navigate('/signup')}
              >
                Sign Up
              </button>
            </p>
          </div>
        </div>

        <p className='text-center mt-8 text-[10px] text-gray-600 uppercase tracking-widest font-medium'>
          Secure Session &copy; 2026
        </p>
      </div>
    </div>
  )
}

export default Login
