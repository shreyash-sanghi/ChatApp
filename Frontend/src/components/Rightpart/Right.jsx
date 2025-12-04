import React, { useEffect } from "react";
import Messages from "./Messages.jsx";
import Typesend from "./Typesend.jsx";
import useConversation from "../../zustand/useConversation.js";
import { useAuth } from "../../context/AuthProvider.jsx";
import { CiMenuFries } from "react-icons/ci";
import { HiSparkles } from "react-icons/hi";
import { TfiBackLeft } from "react-icons/tfi";

function Right() {
  const { selectedConversation, setSelectedConversation } = useConversation();

  useEffect(() => {
    return setSelectedConversation(null);
  }, []);
  
  return (
    <div className="w-full h-screen pl-2 md:pl-0 py-2 pr-2 rounded-sm bg-gradient-to-b bg-black">
    <div className="w-full h-full bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-gray-300 flex flex-col">

      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          {/* Top header fixed */}
          <div className="flex-none static top-0 p-2 bg-white/5 backdrop-blur-lg border-b border-white/10">
            <div className="flex items-center gap-3">
              <label
                htmlFor="my-drawer-2"
                className="btn btn-ghost drawer-button md:hidden -ml-2"
              >
                <TfiBackLeft className="text-white pl-2 text-2xl sm:text-3xl" />
              </label>

              <div className="w-10 h-10 cursor-pointer rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold">
                {selectedConversation.fullname?.[0]?.toUpperCase() || "U"}
              </div>

              <div>
                <h3 className="text-white font-semibold">
                  {selectedConversation.fullname}
                </h3>
                <span className="text-xs text-green-400">● Online</span>
              </div>
            </div>
          </div>

          {/* Scrollable Messages Area */}
          <div className="flex-1 overflow-y-auto">
            <Messages />
          </div>

          {/* Bottom fixed */}
          <div className="flex-none">
            <Typesend />
          </div>
        </>
      )}
    </div>
    </div>
  );
}

export default Right;

const NoChatSelected = () => {
  const [authUser] = useAuth();
  
  return (
    <div className="relative h-full p-2 flex flex-col">
      <label
        htmlFor="my-drawer-2"
        className="btn btn-ghost drawer-button lg:hidden absolute left-5 top-6 z-10"
      >
        <CiMenuFries className="text-white text-xl" />
      </label>

      <div className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-md px-6">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-400 to-green-600 rounded-3xl flex items-center justify-center shadow-2xl">
            <HiSparkles className="text-white text-5xl" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-3">
            Welcome, <span className="text-green-400">{authUser.user.fullname}</span>
          </h1>
        </div>
      </div>
    </div>
  );
};
