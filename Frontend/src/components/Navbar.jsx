import React from 'react'
import { FaSignOutAlt } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from '../main'
import { setUserData, setOtherUsers } from '../redux/user.Slice'

function Navbar() {
    const { userData, selectedUser } = useSelector((state) => state.user)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleLogout = async () => {
        try {
            await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true })
            dispatch(setUserData(null))
            dispatch(setOtherUsers(null))
            navigate('/login')
        } catch (error) {
            console.error('Logout failed:', error)
            dispatch(setUserData(null))
            dispatch(setOtherUsers(null))
            navigate('/login')
        }
    }

    return (
        <div className={`${selectedUser ? 'hidden lg:flex' : 'flex'} fixed bottom-0 left-0 w-full h-16 lg:static lg:w-20 lg:h-screen lg:flex-col items-center justify-between py-6 lg:py-10 bg-[#0a0a0a]/80 lg:bg-[#0a0a0a]/50 backdrop-blur-xl border-t lg:border-t-0 lg:border-r border-white/5 z-20 transition-all duration-300`}>
            {/* Top Logo */}
            <div className='w-10 h-10 lg:w-12 lg:h-12 bg-linear-to-br from-indigo-500 to-purple-600 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.4)]'>
                <span className='font-bold text-lg lg:text-xl text-white'>L</span>
            </div>

            {/* Bottom Section: Profile + Logout */}
            <div className='flex items-center lg:flex-col gap-6 lg:gap-8'>
                {/* Profile */}
                <button
                    onClick={() => navigate('/profile')}
                    className='w-11 h-11 lg:w-12 lg:h-12 rounded-full border-2 border-indigo-500/30 p-0.5 hover:border-indigo-500 transition-all cursor-pointer overflow-hidden group/profile relative shadow-lg'
                    title="My Profile"
                >
                    <img
                        src={userData?.profilePic || 'https://api.dicebear.com/7.x/avataaars/svg?seed=User'}
                        alt="Me"
                        className='w-full h-full rounded-full object-cover transition-transform group-hover/profile:scale-110'
                    />
                    <div className="absolute inset-0 bg-indigo-500/0 group-hover/profile:bg-indigo-500/20 transition-colors"></div>
                </button>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    className='p-2 lg:p-3 text-gray-500 hover:text-red-400 transition-all cursor-pointer group flex flex-col items-center gap-1'
                >
                    <FaSignOutAlt size={22} />
                    <span className='text-[10px] font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity'>Logout</span>
                </button>
            </div>
        </div>
    )
}

export default Navbar
