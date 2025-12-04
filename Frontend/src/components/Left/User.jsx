import React from "react";
import useConversation from "../../zustand/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";

function User({ user }) {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const isSelected = selectedConversation?._id === user._id;
  const { socket, onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(user._id);

  return (
    <div
      className={`rounded-xl transition-all duration-200 cursor-pointer ${
        isSelected
          ? "bg-gradient-to-r from-green-500/20 to-green-600/20 border-l-4 border-green-500"
          : "hover:bg-slate-800/50"
      }`}
      onClick={() => setSelectedConversation(user)}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="relative flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold">
                {user.fullname?.[0]?.toUpperCase() || "U"}
              </div>
        </div>

   
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className={`font-semibold truncate ${
              isSelected ? "text-white" : "text-gray-200"
            }`}>
              {user.fullname}
            </h3>
            {isOnline && (
              <span className="text-xs text-green-400 font-medium">Online</span>
            )}
          </div>
          <p className="text-xs text-gray-400 truncate">{user.email}</p>
        </div>
      </div>
    </div>
  );
}

export default User;