import React, { useState, useEffect } from 'react';

function ArtistListing() {
   const [data, setData] = useState([]);

   useEffect(() => {
      fetch('http://localhost:8000/artists')
         .then(response => response.json())
         .then(data => setData(data));
   }, []);

   return (
      <div className="public flex w-full h-full gap-4">
         <div className="w-full bg-zinc-900 rounded-xl m-3">

            <div className='grid grid-cols-6 text-2xl space-x-6 space-y-6 ml-10'>
               {data.map(item => (
                  <div key={item.id} className='flex flex-col rounded-lg text-white hover:bg-gray-700 text-center items-center p-4'>
                     <img src={item.photo} alt="logo" className='w-[250px] h-[250px] rounded-full' />
                     <h2>{item.name}</h2>
                  </div>
               ))}
            </div>
         </div>

      </div>

   );
}

export default ArtistListing; 