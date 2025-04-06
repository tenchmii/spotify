import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate(); // for navigation

  useEffect(() => {
    const userStorage = localStorage.getItem("user");
    if (userStorage) {
      setUser(JSON.parse(userStorage));
    }
  }, []);

  

  if (!user) {
    return (
      <div className="w-full flex flex-col bg-black p-3 text-white">
        <h1 className="text-xl">Loading profile...</h1>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-[#484343] text-white flex flex-col items-center">
      <div className="bg-[#09d236] rounded-full w-36 h-36 flex items-center justify-center mb-6 mt-10">
        <h1 className="text-8xl font-bold text-black">
          {user.username.substring(0, 1).toUpperCase()}
        </h1>
      </div>
      <p className="text-xl mb-4">Email: {user.email}</p>   
    </div>
  );
};

export default Profile;

