
import React, { useState } from "react";
import Left from "./components/Left/Left.jsx";
import Right from "./components/Right/Right.jsx";
import Signup from "./components/Auth/Signup.jsx";
import Login from "./components/Auth/Login.jsx";
import { useAuth } from "./context/AuthContext/AuthProvider";
import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";
import useConversation from "./zustand/useConversation.js";

function App() {
  const [authUser, setAuthUser] = useAuth();
  const { selectedConversation } = useConversation();
  
  console.log(authUser);
  
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            authUser ? (
              <div className="flex h-screen overflow-hidden">
                {/* Left Sidebar - Hidden on mobile when chat is selected */}
                <div className={`${
                  selectedConversation ? 'hidden' : 'block'
                } md:block w-full md:w-80 flex-shrink-0`}>
                  <Left />
                </div>
                
                {/* Right Chat Area - Hidden on mobile when no chat selected */}
                <div className={`${
                  selectedConversation ? 'block' : 'hidden'
                } md:block flex-1 w-full`}>
                  <Right />
                </div>
              </div>
            ) : (
              <Navigate to={"/login"} />
            )
          }
        />
        <Route
          path="/login"
          element={authUser ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/signup"
          element={authUser ? <Navigate to="/" /> : <Signup />}
        />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;