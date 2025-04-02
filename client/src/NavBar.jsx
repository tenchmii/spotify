import { Link } from "react-router-dom";

const Navbar = () => {
   return (
      <div className="flex text-white justify-center p-4 space-x-2">
         <Link to="/home">
            <button className="bg-gray-800 rounded-4xl font-bold text-xl p-4 cursor-pointer">
               <span>Home</span>
            </button>
         </Link>

         <Link to="/search">
            <button className="bg-gray-800 rounded-4xl font-bold text-xl p-4 cursor-pointer">
               <span>Search</span>
            </button>
         </Link>

         <Link to="/genrelisting">
            <button className="bg-gray-800 rounded-4xl font-bold text-xl p-4 cursor-pointer">
               <span>Genres</span>
            </button>
         </Link>

         <Link to="/albumlisting">
            <button className="bg-gray-800 text-xl font-bold rounded-4xl p-4 cursor-pointer">
               <span>Albums</span>
            </button>
         </Link>

         <Link to="/artistlisting">
            <button className="bg-gray-800 rounded-4xl font-bold text-xl p-4 cursor-pointer">
               <span>Artists</span>
            </button>
         </Link>

         <Link to="/profile">
            <button className="bg-gray-800 rounded-4xl font-bold text-xl p-4 cursor-pointer">
               <span>Profile</span>
            </button>
         </Link>
      </div>
   );
};

export default Navbar;
