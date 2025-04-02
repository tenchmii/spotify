import React, { useState, useEffect } from 'react';
const SearchPage = () => {
   return (
      <div className="w-full flex justify-center p-3 h-screen">
         <div className='w-full flex flex-col items-center'>
         <input type="search" placeholder="What do you want to play" className="bg-gray-600 w-1/4 text-xl rounded-full pl-5 p-3 text-white" />

         </div>
      </div>

   )
}

export default SearchPage;