import React, {  useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";
import Card from "./Card";

export default function Profile() {
  const { user , setUser} = useContext(UserContext);
  const navigate = useNavigate();
  console.log("data:",user);
  
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Profile...
      </div>
    );
  }


  const handleLogout = () => {
    localStorage.removeItem("loggedUserId");
    setUser(null);
    navigate("/login");
  };


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center w-96">
        <div className="w-32 h-32 bg-blue-500 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
          {user.name}
        </div>
        <h1 className="text-2xl font-bold"> {user.name}</h1>
        <p className="text-gray-500 ">{user.email}</p>
        <p className="text-blue-500 font-semibold mb-6">
          User Id is : {user.id}
        </p>
        <button
          onClick={handleLogout}
          className="text-red-500 font-semibold underline"
        >
          Log Out
        </button>
      </div>
      <div className="">
        <Card  />
      </div>
    </div>
  );
}
