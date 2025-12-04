import React, { useEffect, useRef } from "react";
import Message from "./Message.jsx";
import useGetMessage from "../../context/messages/useresGetMessages.js";
import Loading from "../Loading.jsx";
import useGetSocketMessage from "../../context/messages/usersGetSocketMessage.js";

function Messages() {
  const { loading, messages } = useGetMessage();
  useGetSocketMessage();
  
  const lastMsgRef = useRef();
  
  useEffect(() => {
    setTimeout(() => {
      if (lastMsgRef.current) {
        lastMsgRef.current.scrollIntoView({
          behavior: "smooth",
        });
      }
    }, 100);
  }, [messages]);

  return (
    <div className="p-4 space-y-2 min-h-full">
      {loading ? (
        <div className="flex items-center justify-center h-full">
          <Loading />
        </div>
      ) : (
        messages.length > 0 &&
        messages.map((message) => (
          <div key={message._id} ref={lastMsgRef}>
            <Message message={message} />
          </div>
        ))
      )}

      {!loading && messages.length === 0 && (
        <div className="flex items-center justify-center h-full">
          <div className="text-center bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
            <p className="text-gray-400">
              👋 Say Hello
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Messages;