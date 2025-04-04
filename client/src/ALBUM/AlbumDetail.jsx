import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const AlbumDetail = () => {
  const [data, setData] = useState({});
  const location = useLocation();
  const { id } = location.state; 
  console.log(id)
  useEffect(() => {
    const fetchAlbum = async () => {
      try {
        const response = await fetch(`http://localhost:8000/albums/${id}`);
        const albumData = await response.json();
        setData(albumData);
      } catch (error) {
        console.error("Error fetching album:", error);      
      }
    };

    fetchAlbum();
  }, [id]); 

  return (
    <div className="flex flex-col text-white ">
      <div className="flex flex-col">
        <img src={data.cover} alt={data.name} className="w-[300px] rounded-lg"/>
        <div>
          <h1>{data.name}</h1>
          <p>{data.description}</p>
        </div>
      </div>
    </div>

  );
};

export default AlbumDetail;

  
