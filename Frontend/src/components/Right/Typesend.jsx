import React, { useState } from "react";
import { IoSend } from "react-icons/io5";
import useSendMessage from "../../context/messages/usersSendMessage.js";

function Typesend() {
  const [message, setMessage] = useState("");
  const { loading, sendMessages } = useSendMessage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (message.trim()) {
      await sendMessages(message);
      setMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="p-4 bg-white/5 backdrop-blur-lg border-t border-white/10">
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 bg-slate-800/50 border border-white/20 rounded-xl outline-none px-4 py-3 text-white placeholder-gray-400 focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !message.trim()}
            className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <IoSend className="text-white text-xl" />
          </button>
        </div>
      </div>
    </form>
  );
}

export default Typesend;