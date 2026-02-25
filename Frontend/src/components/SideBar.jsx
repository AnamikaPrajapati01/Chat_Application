import React from 'react'
import { FaSearch, FaSignOutAlt, FaTimes } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setUserData, setOtherUsers, setSelectedUser } from '../redux/user.Slice'
import axios from 'axios'
import { serverUrl } from '../main'
import download from '../assets/download.jpg'


function SideBar({ selectedChat, setSelectedChat, user }) {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const onSelectChat = (item) => {
        setSelectedChat(item)
        dispatch(setSelectedUser(item))
    }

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

    const { otherUsers, onlineUsers } = useSelector((state) => state.user)
    const [isSearchOpen, setIsSearchOpen] = React.useState(false)
    const [searchTerm, setSearchTerm] = React.useState('')

    const filteredUsers = otherUsers?.filter(u =>
        (u.name || u.fullName || u.username || '').toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className='flex flex-col h-full bg-transparent relative overflow-hidden'>

            {/* Sidebar Header */}
            <div className='bg-[#0a0a0a] px-4 lg:px-6 py-4 lg:py-6 border-b border-white/5 flex items-center justify-between shadow-sm shrink-0'>
                <div className='flex items-center gap-3 w-full justify-center relative'>
                    <h2 className='text-white font-bold text-xl tracking-tight'>
                        LINKMATES<span className='text-indigo-500'>.</span>
                    </h2>
                </div>
            </div>

            {/* Search and Avatars Row */}
            <div className='px-6 py-4 border-b border-white/5 bg-[#0a0a0a]/20'>
                <div className='flex items-start gap-4'>
                    {!isSearchOpen ? (
                        <button
                            className='w-12 h-12 bg-white/5 border border-white/5 rounded-full flex items-center justify-center shadow-lg hover:bg-white/10 transition-all shrink-0 cursor-pointer'
                            onClick={() => setIsSearchOpen(true)}
                        >
                            <FaSearch className='text-gray-500 text-sm' />
                        </button>
                    ) : (
                        <div className='flex items-center gap-2 flex-1 bg-white/5 border border-white/5 rounded-full px-4 py-2.5 transition-all'>
                            <FaSearch className='text-indigo-400 text-xs' />
                            <input
                                type="text"
                                placeholder='Search...'
                                className='flex-1 bg-transparent border-none focus:outline-none text-white placeholder:text-gray-600 text-sm'
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                autoFocus
                            />
                            <button onClick={() => { setIsSearchOpen(false); setSearchTerm(''); }} className='cursor-pointer'>
                                <FaTimes className='text-gray-500 hover:text-white size-3' />
                            </button>
                        </div>
                    )}

                    {!isSearchOpen && (
                        <div className='flex flex-row gap-5 overflow-x-auto no-scrollbar pb-1'>
                            {filteredUsers?.filter(u => onlineUsers?.includes(u._id || u.id)).map((u) => (
                                <div
                                    key={u._id || u.id}
                                    className='flex flex-col items-center gap-2 shrink-0 cursor-pointer group/avatar'
                                    onClick={() => onSelectChat(u)}
                                >
                                    <div className={`w-12 h-12 rounded-full border-2 overflow-hidden shadow-2xl transition-all duration-300 relative ${selectedChat?._id === (u._id || u.id) ? 'border-indigo-400 scale-110' : 'border-white/10 group-hover/avatar:border-white/30'}`}>
                                        <img
                                            src={u.profilePic || download}
                                            alt={u.username}
                                            className='w-full h-full object-cover transition-transform duration-500 group-hover/avatar:scale-110'
                                        />
                                        {onlineUsers?.includes(u._id || u.id) && (
                                            <div className="absolute bottom-1 right-1 w-2.5 h-2.5 bg-green-500 border-2 border-[#0a0a0a] rounded-full shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div>
                                        )}
                                    </div>
                                    <span className={`text-[9px] font-bold uppercase tracking-[0.15em] transition-colors duration-300 ${selectedChat?._id === (u._id || u.id) ? 'text-indigo-400' : 'text-gray-500 group-hover/avatar:text-gray-300'}`}>
                                        {(u.name || u.username)?.split(' ')[0]}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Chat/Users List Section */}
            <div className='flex-1 py-4 px-6 space-y-3 overflow-y-auto custom-scrollbar bg-transparent'>
                {filteredUsers?.length > 0 ? (
                    filteredUsers.map((item) => (
                        <div
                            key={item._id || item.id}
                            onClick={() => onSelectChat(item)}
                            className={`flex items-center gap-4 p-1.5 pr-8 bg-white/5 backdrop-blur-sm rounded-full cursor-pointer transition-all shadow-sm hover:shadow-md active:scale-95 border-2 ${selectedChat?._id === (item._id || item.id) || selectedChat?.id === (item._id || item.id) ? 'border-indigo-500/50 bg-white/10' : 'border-white/5'}`}
                        >
                            <div className='w-14 h-14 rounded-full overflow-hidden shrink-0 shadow-inner bg-white/5 border border-white/10'>
                                <img
                                    src={item.profilePic || item.image || download}
                                    alt={item.name || item.username}
                                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                                />
                            </div>
                            <div className='flex-1'>
                                <h3 className={`font-semibold text-base transition-colors duration-300 ${selectedChat?._id === (item._id || item.id) ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                                    {item.name || item.username}
                                </h3>
                                <div className='flex items-center gap-2'>
                                    <span className={`w-1.5 h-1.5 rounded-full ${onlineUsers?.includes(item._id || item.id) ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-gray-600'}`}></span>
                                    <p className='text-[10px] text-gray-500 font-bold uppercase tracking-widest'>{onlineUsers?.includes(item._id || item.id) ? 'Active Now' : 'Offline'}</p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className='text-center text-gray-400 mt-10 text-sm'>
                        {searchTerm ? 'No results found' : 'No chats yet'}
                    </div>
                )}
            </div>

        </div>
    )
}

export default SideBar
