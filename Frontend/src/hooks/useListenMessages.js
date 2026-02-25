import { useEffect } from "react";
import { useSocketContext } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setMessage } from "../redux/messageSlice";

const useListenMessages = () => {
    const { socket } = useSocketContext();
    const { messages } = useSelector((state) => state.message);
    const dispatch = useDispatch();

    useEffect(() => {
        socket?.on("newMessage", (newMessage) => {
            dispatch(setMessage([...messages, newMessage]));
        });

        return () => socket?.off("newMessage");
    }, [socket, setMessage, messages]);
};
export default useListenMessages;
