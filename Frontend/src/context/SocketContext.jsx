import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext/AuthProvider";
import { io } from "socket.io-client";

const socketContext = createContext();

export const useSocketContext = () => useContext(socketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [authUser] = useAuth();
const BASE_URL = "http://localhost:4001"|| import.meta.env.VITE_API_URL
  useEffect(() => {
    if (authUser) {
     console.log("call")
      const newSocket = io(BASE_URL, {
        query: {
          userId: authUser.user._id,
        },
      });

      setSocket(newSocket);

      newSocket.on("getOnlineUsers", (users) => {
        setOnlineUsers(users);
      });

      return () => newSocket.close();
    } else {
      if (socket) {
        socket.close();
        setSocket(null);
      }
    }
  }, [authUser]);

  return (
    <socketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </socketContext.Provider>
  );
};
