import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';

function Home() {
   const [data, setData] = useState([]);

   useEffect(() => {
      fetch('http://localhost:8000/albums')
         .then(response => response.json())
         .then(data => {
            const randomData = data.sort(() => Math.random() - 0.5);
            setData(randomData.slice(0, 24));
         });
   }, []);

   return (
      <div className='grid grid-cols-6 text-2xl space-x-4 space-y-4'>
         {data.map(item => (
            <Link to={`/albums/${item.id}`} key={item.id}>
               <div key={item.id} className='flex flex-col rounded-lg text-white hover:bg-gray-700 text-center items-center p-3'>
                  <img src={item.cover} alt="logo" className='w-[250px] rounded-lg' />
                  <h2>{item.name}</h2>
               </div>
            </Link>
         ))}
      </div>



   );
}

export default Home; 