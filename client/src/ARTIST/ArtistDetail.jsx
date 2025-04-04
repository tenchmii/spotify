import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const ArtistDetail = () => {
  const [data, setData] = useState({});
  const location = useLocation();
  const { id } = location.state; 
  console.log(id)
  useEffect(() => {
    const fetchArtist = async () => {
      try {
        const response = await fetch(`http://localhost:8000/artists/${id}`);
        const artistData = await response.json();
        setData(artistData);
      } catch (error) {
        console.error("Error fetching artist:", error);      }
    };

    fetchArtist();
  }, [id]); 

  return (
    <div className="flex flex-col text-white ">
      <div className="flex flex-col">
        <img src={data.photo} alt={data.name} className="w-[500px] h-[500px] rounded-full"/>
        <div>
          <h1>{data.name}</h1>
          <p>{data.bio}</p>
        </div>
      </div>
    </div>

  );
};

export default ArtistDetail;

  
