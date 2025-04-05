import React, { useState, useEffect } from "react";
import { useParams } from "react-router";

export default function AlbumDetail() {
  const [album, setAlbum] = useState([]);
  const [track, setTrack] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const fetchAlbum = async () => {
      try {
        const response = await fetch(`http://localhost:8000/albums/${id}`);
        const data = await response.json();
        setAlbum(data.album);
        setTrack(data.tracks);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAlbum();
  }, [id]);

  if (!album) return <p>Loading...</p>

  return (
    <div className="flex flex-col items-center text-white p-4">
      <h2 className="text-4xl font-bold mb-4 uppercase">{album.name}</h2>
      <img src={album.cover} alt={album.name} />

      <div className="mt-6 w-full max-w-lg">
        <h4 className="text-2xl font-bold mb-4">Tracks</h4>
        <ul className="mt-4 space-y-4">
          {track.map((track) => (
            <li key={track.id} className="p-2 rounded-lg">
              <p className="text-md font-semibold">{track.track_no}. {track.name}</p>
              <audio
                src={track.mp3}
                controls
                onPlay={(e) => {
                  const audios = document.querySelectorAll("audio");
                  audios.forEach((audio) => {
                    if (audio !== e.target) {
                      audio.pause();
                      audio.currentTime = 0;
                    }
                  });
                }} className="w-full"></audio>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}