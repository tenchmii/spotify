import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';

function AlbumListing() {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(90);
  const targetRef = useRef(null);

  useEffect(() => {
    fetch('http://localhost:8000/albums')
      .then(response => response.json())
      .then(data => setData(data));
  }, []);

  const lastItemIndex = currentPage * itemsPerPage;
  const firstItemIndex = lastItemIndex - itemsPerPage;
  const thisPageItems = data.slice(firstItemIndex, lastItemIndex);

  const pageNumbers = [];
  if (data.length > 0) {
    for (let i = 1; i <= Math.ceil(data.length / itemsPerPage); i++) {
      pageNumbers.push(i);
    }
  }

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    targetRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className='flex flex-col'>
        <div ref={targetRef}></div>
        <div className='grid grid-cols-6 text-2xl space-x-4 space-y-4 ml-10'>
          {thisPageItems.map((album) => {
            return (
            <Link to='/albumdetail' state={{ id: album.id }} >
               <div className='flex flex-col rounded-lg text-white hover:bg-gray-700 text-center items-center p-3'>
                  <img src={album.cover} alt={album.name} className='w-[300px] rounded-lg' />
                  <h2>{album.name}</h2>
               </div>
            </Link>
            );
          })}
        </div>
        <nav className='mt-4 flex justify-center'>
          <ul className='flex space-x-2'>
            {pageNumbers.map((pageNumber, index) => (
              <li key={index}>
                <button
                  onClick={() => handlePageChange(pageNumber)}
                  className={`px-4 py-2 rounded-md ${
                    currentPage === pageNumber
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {pageNumber}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

export default AlbumListing;
