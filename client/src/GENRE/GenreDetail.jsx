import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function GenreDetails() {
  const [genre, setGenre] = useState(null);
  const [albums, setAlbums] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    fetch(`http://localhost:8000/genres/${id}`)
      .then((response) => response.json())
      .then((data) => setGenre(data)); 

    fetch(`http://localhost:8000/albums`)
      .then((response) => response.json())
      .then((data) => setAlbums(data)); 
  }, [id]);

  if (!genre || !albums.length) return null;

  return (
    <div className="flex flex-col">
      <h1 className="text-white">{genre.name}</h1>
        <div className='grid grid-cols-6 text-2xl space-x-4 space-y-4 ml-10'>
      {genre.albums.map((genreAlbumId) => {
        const album = albums.find((album) => album.id === genreAlbumId);
        return (
          <Link key={genreAlbumId} to={`/albums/${album.id}`}>
            <div className='flex flex-col rounded-lg text-white hover:bg-gray-700 text-center items-center p-3'>
              <img
                src={album.cover}
                alt={album.name}
                className="w-[250px] rounded-lg"
              />
              <h3>{album.name}</h3>
            </div>
          </Link>
        );
      })}
    </div>
    </div>
  );
}
