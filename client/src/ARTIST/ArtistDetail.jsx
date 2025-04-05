import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

export default function ArtistDetail() {
  const [artist, setArtist] = useState(null);
  const [albums, setAlbums] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    fetch(`http://localhost:8000/artists/${id}`)
      .then((res) => res.json())
      .then((data) => setArtist(data));

    fetch(`http://localhost:8000/albums/artist/${id}`)
      .then((res) => res.json())
      .then((data) => setAlbums(data));
  }, [id]);

  if (!artist) return <p className="text-white">Loading...</p>;

  return (
    <div className="flex flex-col text-md text-white items-center justify-center">
      <h1 className="text-3xl font-bold mt-5">{artist.name}</h1>
      <img
        src={artist.photo}
        alt={artist.name}
        className="w-[500px] h-[450px] rounded-lg object-cover"
      />
      <p className="w-2/4 mx-auto">{artist.bio}</p>

      <h3 className="mt-5 text-2xl font-bold">Albums of {artist.name}:</h3>
      <div className="flex flex-wrap justify-center gap-6 mt-6">
        {albums.map((album) => (
          <Link to={`/albums/${album.id}`} key={album.id}>
            <div className="flex flex-col items-center">
              <img
                src={album.cover}
                alt={album.name}
                className="w-[200px] h-[200px] object-cover rounded-lg"
              />
              <h3 className="mt-2 font-semibold">{album.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
