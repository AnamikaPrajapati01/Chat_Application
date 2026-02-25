import React, { useState, useEffect, useRef } from 'react'
import { FaPaperPlane, FaImage, FaSmile, FaEllipsisV, FaPhone, FaVideo, FaTimes, FaArrowLeft } from 'react-icons/fa'
import { useSelector, useDispatch } from 'react-redux'
import axios from 'axios'
import { serverUrl } from '../main.jsx'
import { setMessage } from '../redux/messageSlice.js'
import { setSelectedUser } from '../redux/user.Slice'
import SenderMessage from './SenderMessage'
import ReceiverMessage from './ReceiverMessage'
import download from '../assets/download.jpg'
import EmojiPicker from 'emoji-picker-react'
import useListenMessages from '../hooks/useListenMessages'

function MessageArea({ selectedChat, setSelectedChat, user }) {
    const [input, setInput] = useState('')
    const [image, setImage] = useState(null)
    const [imagePreview, setImagePreview] = useState(null)
    const [showEmojiPicker, setShowEmojiPicker] = useState(false)
    const { selectedUser, userData, onlineUsers } = useSelector((state) => state.user)
    const { messages } = useSelector((state) => state.message)
    const dispatch = useDispatch()
    const scrollRef = useRef()
    const emojiPickerRef = useRef()

    // Listen for incoming messages via socket
    useListenMessages()

    const isOnline = onlineUsers?.includes(selectedUser?._id || selectedUser?.id);

    // Auto scroll to bottom when messages change
    useEffect(() => {
        setTimeout(() => {
            scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
        }, 100);
    }, [messages])

    // Close emoji picker when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target)) {
                setShowEmojiPicker(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setImage(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setImagePreview(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const onEmojiClick = (emojiObject) => {
        setInput(prev => prev + emojiObject.emoji)
    }

    const handleSendMessage = async (e) => {
        e.preventDefault()
        if (!input.trim() && !image) return

        try {
            const formData = new FormData()
            formData.append('content', input)
            if (image) {
                formData.append('profilePic', image)
            }

            const response = await axios.post(`${serverUrl}/api/messages/send/${selectedUser._id}`, formData, {
                withCredentials: true,
                headers: { 'Content-Type': 'multipart/form-data' }
            })

            dispatch(setMessage([...messages, response.data]))
            setInput('')
            setImage(null)
            setImagePreview(null)
            setShowEmojiPicker(false)
        } catch (error) {
            console.error('Error sending message:', error)
        }
    }



    return (
        <div className='flex-1 flex flex-col h-full bg-transparent overflow-hidden relative'>
            {/* Chat Header */}
            <div className='px-3 lg:px-6 py-3 lg:py-6 bg-[#0a0a0a] border-b border-white/5 flex items-center justify-between z-10 shrink-0'>
                {selectedUser ? (
                    <div className='flex items-center gap-4'>
                        {/* Mobile Back Button */}
                        <button
                            onClick={() => dispatch(setSelectedUser(null))}
                            className='lg:hidden p-2 -ml-2 text-gray-400 hover:text-white transition-colors cursor-pointer'
                        >
                            <FaArrowLeft size={18} />
                        </button>

                        <div className='w-12 h-12 rounded-full overflow-hidden border border-white/10'>
                            <img
                                src={selectedUser.profilePic || download}
                                alt={selectedUser.username}
                                className='w-full h-full object-cover'
                            />
                        </div>
                        <div>
                            <h3 className='font-bold text-white text-base'>{selectedUser.username}</h3>
                            <div className='flex items-center gap-1.5'>
                                <span className={`w-1.5 h-1.5 ${isOnline ? 'bg-green-500' : 'bg-gray-600'} rounded-full`}></span>
                                <span className='text-[10px] text-gray-500 uppercase tracking-widest'>{isOnline ? 'Online' : 'Offline'}</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className='flex items-center gap-3'>
                        <div className='w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center'>
                            <FaPaperPlane size={14} className='text-indigo-400 opacity-40' />
                        </div>
                        <h2 className='text-[10px] text-gray-500 font-bold uppercase tracking-widest'>Secure Channel</h2>
                    </div>
                )}

                {selectedUser && (
                    <div className='flex items-center gap-5'>
                        <button
                            onClick={() => {
                                dispatch(setSelectedUser(null));
                                setSelectedChat(null);
                            }}
                            className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-red-500/10 hover:border-red-500/50 transition-all text-gray-400 hover:text-red-400 shadow-lg group/close"
                            title="Close Chat"
                        >
                            <FaTimes size={16} className="group-hover/close:rotate-90 transition-transform duration-300" />
                        </button>
                    </div>
                )}
            </div>

            {!selectedUser ? (
                <div className='flex-1 flex flex-col items-center justify-center bg-transparent text-gray-500'>
                    <div className='flex flex-col items-center'>
                        <div className='w-24 h-24 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center mb-6'>
                            <FaPaperPlane size={32} className='text-indigo-400 opacity-60' />
                        </div>
                        <h3 className='text-2xl font-bold text-white/80'>Chat Directly.</h3>
                        <p className='text-gray-500 text-xs mt-2'>Select a user to start messaging.</p>
                    </div>
                </div>
            ) : (
                <>
                    {/* Messages Area */}
                    <div className='flex-1 overflow-y-auto p-6 custom-scrollbar bg-transparent'>
                        <div className='flex flex-col gap-1'>
                            {messages && messages.length > 0 ? (
                                messages.map((msg, index) => {
                                    const isSender = msg.sender === userData?._id || msg.sender?._id === userData?._id;
                                    if (isSender) {
                                        return <SenderMessage key={msg._id || index} message={msg.content} image={msg.image} />
                                    } else {
                                        return <ReceiverMessage key={msg._id || index} message={msg.content} image={msg.image} profilePic={selectedUser.profilePic || download} />
                                    }
                                })
                            ) : (
                                <div className='flex-1 flex flex-col items-center justify-center text-gray-400 opacity-60'>
                                    <p className='text-[10px] font-bold uppercase tracking-widest italic'>No messages yet. Say hello!</p>
                                </div>
                            )}
                            <div ref={scrollRef} />
                        </div>
                    </div>

                    {/* Input Area */}
                    <div className='p-4 lg:p-6 bg-white/5 backdrop-blur-md border-t border-white/5'>
                        {imagePreview && (
                            <div className='mb-4 relative inline-block'>
                                <img src={imagePreview} alt="Preview" className='w-32 h-32 object-cover rounded-xl border-2 border-indigo-500' />
                                <button
                                    onClick={() => { setImage(null); setImagePreview(null) }}
                                    className='absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-lg hover:bg-red-600'
                                >
                                    ×
                                </button>
                            </div>
                        )}

                        <form onSubmit={handleSendMessage} className='flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-4 py-2 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all'>
                            <div className='flex items-center gap-3 text-gray-500'>
                                <label className='cursor-pointer hover:text-indigo-400 transition-colors'>
                                    <FaImage size={20} />
                                    <input
                                        type="file"
                                        className='hidden'
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />
                                </label>
                                <div className='relative' ref={emojiPickerRef}>
                                    <FaSmile
                                        size={20}
                                        className={`cursor-pointer transition-colors ${showEmojiPicker ? 'text-indigo-400' : 'hover:text-indigo-400'}`}
                                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                    />
                                    {showEmojiPicker && (
                                        <div className='absolute bottom-12 left-0 z-50 shadow-2xl rounded-2xl overflow-hidden max-w-[85vw] sm:max-w-none'>
                                            <EmojiPicker
                                                onEmojiClick={onEmojiClick}
                                                theme="dark"
                                                width="100%"
                                                height={window.innerWidth < 640 ? 350 : 450}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <input
                                type="text"
                                placeholder='Type a message...'
                                className='flex-1 bg-transparent border-none focus:outline-none py-2 text-white/90 placeholder:text-gray-500 font-medium'
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                            />

                            <button
                                type="submit"
                                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${input.trim() || image ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-105' : 'bg-white/5 text-gray-600 cursor-not-allowed'}`}
                                disabled={!input.trim() && !image}
                            >
                                <FaPaperPlane size={16} />
                            </button>
                        </form>
                    </div>
                </>
            )}
        </div>
    )
}

export default MessageArea