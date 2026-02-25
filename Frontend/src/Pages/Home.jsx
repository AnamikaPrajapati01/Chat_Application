import React, { useState } from 'react'
import SideBar from '../components/SideBar'
import MessageArea from '../components/MessageArea'
import Navbar from '../components/Navbar'
import { useSelector } from 'react-redux'
import useGetMessage from '../hooks/getMessage'

function Home() {
  const [selectedChat, setSelectedChat] = useState(null)
  const { userData, selectedUser } = useSelector((state) => state.user)
  // use custom hook to fetch messages whenever selected user changes
  useGetMessage()


  return (
    <div className='h-screen w-full flex flex-col lg:flex-row bg-[#050505] text-white selection:bg-indigo-500/30 overflow-hidden font-sans'>
      <Navbar />
      {/* Main Container */}
      <div className={`flex-1 flex relative z-10 overflow-hidden bg-[#0a0a0a] ${!selectedUser ? 'pb-16 lg:pb-0' : ''}`}>

        {/* Sidebar - Dynamic visibility on mobile */}
        <div className={`w-full lg:w-96 h-full border-r border-white/10 flex flex-col shrink-0 transition-all duration-300 ${selectedUser ? 'hidden lg:flex' : 'flex'}`}>
          <SideBar selectedChat={selectedChat} setSelectedChat={setSelectedChat} user={userData} />
        </div>

        {/* Main Content Area - Dynamic visibility on mobile */}
        <div className={`flex-1 h-full flex flex-col transition-all duration-300 ${!selectedUser ? 'hidden lg:flex' : 'flex'}`}>
          <MessageArea selectedChat={selectedChat} setSelectedChat={setSelectedChat} user={userData} />
        </div>
      </div>
    </div>
  )
}

export default Home
