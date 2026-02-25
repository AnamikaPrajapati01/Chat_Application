import { useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../main.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { setUserData } from '../redux/user.Slice'

export const useGetCurrentUser = () => {
    let dispatch = useDispatch()
    let { userData } = useSelector((state) => state.user)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                let result = await axios.get(`${serverUrl}/api/user/current`, { withCredentials: true })
                dispatch(setUserData(result.data.user))
            }
            catch (error) {
                console.error('Error fetching current user:', error);
            }

        }
        fetchUser()
    }, [])
}


export default useGetCurrentUser