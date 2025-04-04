import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';  // Import Link for navigation
import Logo from '../assets/spotify.png';

function GenreListing() {
   const [data, setData] = useState([]);

   useEffect(() => {
      fetch('http://localhost:8000/genres')  // Fetch genres from API
         .then(response => response.json())
         .then(data => setData(data));
   }, []);

   return (
      <div className="w-full bg-zinc-900 rounded-xl m-3">
         <div className='grid grid-cols-5 text-2xl space-x-4 space-y-4 ml-10'>
            {data.map(item => (
               <Link to={`/genre/${item.id}`} key={item.id}>  {/* Navigate to GenreDetail */}
                  <div className='flex flex-col rounded-lg text-white hover:bg-gray-700 text-center items-center cursor-pointer p-3'>
                     <img src={Logo} alt="logo" className='w-[300px]' />
                     <h2>{item.name}</h2>
                  </div>
               </Link>
            ))}
         </div>
      </div>
   );
}

export default GenreListing;
