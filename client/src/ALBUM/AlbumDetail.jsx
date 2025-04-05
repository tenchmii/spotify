import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import { Link } from "react-router";

export default function AlbumDetail() {
  const [album, setAlbum] = useState(null);
  const [track, setTrack] = useState([]);
  const [artist, setArtist] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchAlbumAndTracks = async () => {
      try {
        const response = await fetch(`http://localhost:8000/albums/${id}`);
        const data = await response.json();
        setAlbum(data.album);
        setTrack(data.tracks);

        const artistResponse = await fetch(
          `http://localhost:8000/artists/${data.album.artist_id}`
        );
        const artistData = await artistResponse.json();
        setArtist(artistData);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAlbumAndTracks();
  }, [id]);

  if (!album || !artist) return <p>Loading...</p>;

  return (
    <div className="flex flex-col text-white items-center px-4">
      <div className="flex flex-col md:flex-row gap-10 max-w-5xl w-full">
        <img src={album.cover} alt={album.name} className="w-[280px] rounded-lg" />
        <div className="flex flex-col justify-center mt-6 md:mt-0">
          <p className="uppercase text-gray-400 mt-40">Album</p>
          <h1 className="text-5xl font-bold">{album.name}</h1>
          <div className="flex items-center mt-4 gap-2">
            <img src={artist.photo} alt="" className="w-10 h-10 rounded-full object-cover" />
            <Link to={`/artist/${artist.id}`}>
              <p className="hover:underline font-bold">{artist.name}</p>
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full mt-10 flex justify-center">
        <div className="w-full max-w-3xl">
          <h4 className="text-4xl font-bold mb-6 text-center">Tracks</h4>
          <ul className="space-y-4">
            {track.map((track) => (
              <li key={track.id} className="p-2">
                <p className="text-md font-semibold">
                  {track.track_no}. {track.name}
                </p>
                <audio src={track.mp3} controls
                  onPlay={(e) => {
                    const audios = document.querySelectorAll("audio");
                    audios.forEach((audio) => {
                      if (audio !== e.target) {
                        audio.pause();
                        audio.currentTime = 0;
                      }
                    })
                  }} className="w-full">
                </audio>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
