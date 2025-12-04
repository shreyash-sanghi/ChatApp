import React, { useState } from "react";
import { BiLogOutCircle } from "react-icons/bi";
import { FiSettings } from "react-icons/fi";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { axiosInstance } from "../../API/axiosApi";

function Logout() {
  const [loading, setLoading] = useState(false);

const handleLogout = async () => {
  setLoading(true);

  try {
    const res = await axiosInstance.post("/user/logout");

    localStorage.removeItem("ChatApp");
    Cookies.remove("jwt");

    toast.success("Logged out successfully");
    window.location.reload();
  } catch (error) {
    console.log("Error in Logout", error);
    toast.error("Error in logging out");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="border-t  px-4 py-3">
      <div className="flex items-center gap-2">
        <button
          className="flex-1 flex items-center justify-center gap-2 bg-slate-800/50 hover:bg-slate-700/50 text-gray-300 hover:text-white px-4 py-3 rounded-xl transition-all border border-slate-700/50"
        >
          <FiSettings className="text-xl" />
          <span className="font-medium">Settings</span>
        </button>

        <button
          onClick={handleLogout}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 px-4 py-3 rounded-xl transition-all border border-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-400"></div>
          ) : (
            <>
              <BiLogOutCircle className="text-2xl" />
              <span className="font-medium">Logout</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default Logout;