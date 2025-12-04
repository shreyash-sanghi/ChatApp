import { useEffect } from "react";
import useConversation from "../../zustand/useConversation.js";
import { useSocketContext } from "../SocketContext.jsx";

const useGetSocketMessage = () => {
  const { socket } = useSocketContext();
  const { selectedConversation, addMessage } = useConversation();

  useEffect(() => {
    if (!socket) return;

    socket.on("newMessage", (msg) => {
      // Only update if this message belongs to the open chat
      if (
        msg.senderId === selectedConversation?._id ||
        msg.receiverId === selectedConversation?._id
      ) {
        addMessage(msg);
      }
    });

    return () => socket.off("newMessage");
  }, [socket, selectedConversation, addMessage]);
};

export default useGetSocketMessage;
