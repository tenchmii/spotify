import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function ArtistDetail() {
  const [artist, setArtist] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const fetchArtist = async () => {
      try {
        const response = await fetch(`http://localhost:8000/artists/${id}`);
        const data = await response.json();
        setArtist(data);
      } catch (err) {
        console.error(err);
      } 
    };

    fetchArtist();
  }, [id]);

  return (
      <div className="flex flex-col">
        <div className="flex flex-col rounded-lg text-white text-center items-center p-3">
        <h3 className="text-4xl font-bold">{artist.name}</h3>
          <img
            src={artist.photo}
            alt={artist.name}
            className="w-[500px] h-[400px] rounded-lg object-cover"
          />
          <p className="">{artist.bio}</p>
        </div>
      </div>
  );
}
