import React from "react";

function Message({ message }) {
  const authUser = JSON.parse(localStorage.getItem("ChatApp"));
  const itsMe = message.senderId === authUser.user._id;

  const createdAt = new Date(message.createdAt);
  const formattedTime = createdAt.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`flex ${itsMe ? 'justify-end' : 'justify-start'} mb-4 px-2`}>
      <div className={`flex flex-col ${itsMe ? 'items-end' : 'items-start'} max-w-[75%] sm:max-w-xs md:max-w-md`}>
        {/* Message Bubble */}
        <div className={`relative px-2 py-1 ${
          itsMe 
            ? 'bg-gradient-to-br from-green-400 to-green-600 text-white rounded-[20px] rounded-br-[5px] shadow-lg shadow-green-500/20' 
            : 'bg-white/10 backdrop-blur-lg border border-white/20 text-gray-100 rounded-[20px] rounded-bl-[5px] shadow-lg'
        }`}>
 
          
          <p className="text-sm md:text-base break-words relative z-10 leading-relaxed">
            {message.message}
          </p>
        </div>
        
        <div className={`text-xs text-gray-500 mt-1.5 px-2 flex items-center gap-1 ${
          itsMe ? 'flex-row-reverse' : 'flex-row'
        }`}>
          <span>{formattedTime}</span>
          {itsMe && (
            <svg 
              className="w-4 h-4 text-green-400" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

export default Message;