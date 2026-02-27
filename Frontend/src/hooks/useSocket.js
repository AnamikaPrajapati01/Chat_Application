import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import io from "socket.io-client";
import { setOnlineUsers } from "../redux/user.Slice";

const useSocket = () => {
    const { userData } = useSelector((state) => state.user);
    const [socket, setSocket] = useState(null);
    const dispatch = useDispatch();

    useEffect(() => {
        if (userData && userData._id) {
            const newSocket = io("https://realtime-chatapplication-b8sg.onrender.com", {
                query: {
                    userId: userData._id,
                },
                transports: ["websocket"],  // Force WebSocket (avoid slow HTTP polling on Render)
                withCredentials: true,
            });

            setSocket(newSocket);

            newSocket.on("getOnlineUsers", (users) => {
                dispatch(setOnlineUsers(users));
            });

            return () => {
                newSocket.close();
                setSocket(null);
            };
        } else {
            if (socket) {
                socket.close();
                setSocket(null);
            }
        }
    }, [userData]);

    return socket;
};

export default useSocket;
