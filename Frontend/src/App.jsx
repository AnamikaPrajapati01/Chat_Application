import React, { createContext, useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import SignUp from './Pages/signUp'
import useGetCurrentUser from './hooks/getCurrentUser'
import { useSelector } from 'react-redux'
import Profile from './Pages/Profile'
import Home from './Pages/Home'
import getOtherUsers from './hooks/getOtherUsers'
import useSocket from './hooks/useSocket'

export const SocketContext = createContext();

export const useSocketContext = () => {
  return useContext(SocketContext);
}

function App() {
  useGetCurrentUser()
  getOtherUsers()
  const socket = useSocket()
  let { userData } = useSelector((state) => state.user)

  return (
    <SocketContext.Provider value={{ socket }}>
      <Routes>
        <Route path='/login' element={!userData ? <Login /> : <Navigate to='/' />} />
        <Route path='/signup' element={!userData ? <SignUp /> : <Navigate to='/profile' />} />
        <Route path='/' element={userData ? <Home /> : <Navigate to='/login' />} />
        <Route path='/profile' element={userData ? <Profile /> : <Navigate to='/signup' />} />
      </Routes>
    </SocketContext.Provider>
  )
}

export default App
