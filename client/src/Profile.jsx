import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate(); 

  useEffect(() => {
    const userStorage = localStorage.getItem("user");
    if (userStorage) {
      setUser(JSON.parse(userStorage));
    }
  }, []);

  const Logout = () => {
   localStorage.removeItem("user"); 
   navigate("/login");
 };


  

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
      <button onClick={Logout} className='bg-red-500 rounded-full p-2 font-bold hover:bg-red-700 cursor-pointer'>Log out</button>
    </div>
  );
};

export default Profile;

