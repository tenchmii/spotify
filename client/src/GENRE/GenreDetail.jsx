import React, { useState, useEffect } from 'react'; 
 
function GenreDetail() { 
  const [data, setData] = useState([]); 
 
  useEffect(() => { 
    fetch('http://localhost:8000/genres/{id}') 
      .then(response => response.json()) 
      .then(data => setData(data)); 
      console.log(data)
  }, []); 
 
  return ( 
    <div className='grid grid-cols-8 text-xl space-x-4 space-y-4'> 
      {data.map(item => ( 
        <div key={item.id} className='flex flex-col rounded-lg text-white hover:bg-gray-700 text-center items-center p-2'> 
          <img src={item.cover} alt="Album cover" className='w-[200px] h-[200px]'/>
          <h2 className='font-bold'>{item.name}</h2>

        </div> 
      ))} 
    </div> 
  ); 
} 
 
export default GenreDetail;