import React from "react";
import Search from "./Search";
import Users from "./Users";
import Logout from "./Logout";
import { HiSparkles } from "react-icons/hi";

function Left() {

  const getInitials = (name) => {
    if (!name) return "U";
    const names = name.split(" ");
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return name[0].toUpperCase();
  };

  return (
    <div className="h-screen bg-black p-2">
    <div className="w-full h-full  bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 p-2 text-gray-300 flex flex-col">

      <div className="flex flex-col gap-4 flex-none">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
            <HiSparkles className="text-white text-xl" />
          </div>
          <h1 className="text-xl font-bold text-white">
            Chat<span className="text-green-400">App</span>
          </h1>
        </div>
        <hr />
        <Search />
      </div>

      <div className="flex-1 overflow-y-scroll overflow-x-hidden mt-2">
        <Users />
      </div>

      <div className="flex-none mt-2">
        <Logout />
      </div>
    </div>
    </div>

  );
}

export default Left;
