import { useEffect } from "react";
import { useSocketContext } from "../App";
import { useDispatch } from "react-redux";
import { addMessage } from "../redux/messageSlice";

const useListenMessages = () => {
    const { socket } = useSocketContext();
    const dispatch = useDispatch();

    useEffect(() => {
        if (!socket) return;

        const handleNewMessage = (newMessage) => {
            dispatch(addMessage(newMessage));
        };

        socket.on("newMessage", handleNewMessage);

        return () => socket.off("newMessage", handleNewMessage);
    }, [socket, dispatch]); // ✅ No 'messages' dependency — avoids stale closure bug
};

export default useListenMessages;
