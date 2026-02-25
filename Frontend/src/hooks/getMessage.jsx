import { useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../main.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { setMessage } from '../redux/messageSlice.js'

// custom hook must start with "use" so React linter treats it correctly
const useGetMessage = () => {
    const dispatch = useDispatch();
    const { userData, selectedUser } = useSelector((state) => state.user);

    useEffect(() => {
        const fetchMessages = async () => {
            if (!selectedUser?._id) return;
            try {
                let result = await axios.get(`${serverUrl}/api/messages/get/${selectedUser._id}`, { withCredentials: true })
                dispatch(setMessage(result.data))
            }
            catch (error) {
                console.error('Error fetching messages:', error);
            }
        }
        fetchMessages()
    }, [selectedUser, userData, dispatch]);
};

export default useGetMessage