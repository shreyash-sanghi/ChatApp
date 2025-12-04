import React from "react";
import User from "./User";
import useGetAllUsers from "../../context/UserContext/useGetAllUsers";
import { BiMessageSquareDetail } from "react-icons/bi";
import { BsPersonBadge } from "react-icons/bs";

function Users() {
  const [allUsers, loading] = useGetAllUsers();

  return (
    <div className="flex flex-col h-full">
      <div className="px-2 py-3 border-b border-slate-700/50">
        <div className="flex items-center gap-2">
          <BsPersonBadge className="text-green-400 text-xl" />
          <h2 className="text-white font-semibold text-lg">Members</h2>
          <span className="ml-auto bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-1 rounded-full">
            {allUsers.length}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
          </div>
        ) : allUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-gray-400">
            <BiMessageSquareDetail className="text-4xl mb-2" />
            <p className="text-sm">No member</p>
          </div>
        ) : (
          allUsers.map((user, index) => <User key={index} user={user} />)
        )}
      </div>
    </div>
  );
}

export default Users;