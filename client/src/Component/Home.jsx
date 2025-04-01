import { Link } from "react-router-dom";
const Home = () => {
   return (

      <div className="w-full flex flex-col bg-black p-3">
         <div className="flex text-white justify-center p-4 space-x-2">
            <button className="bg-gray-800 rounded-full p-4">
               <Link to="/home">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
                     <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg></Link>
            </button>
            <input type="search" placeholder="What do you want to play" className="bg-gray-800 w-1/4 text-xl rounded-full pl-5" />
            <button className="bg-gray-800 rounded-full p-4">
               <Link to="/profile">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
                     <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
               </Link>
            </button>
         </div>
         <div className="flex w-full h-screen gap-4">
            <div className="w-full bg-gray-800 rounded-xl m-3">
               <div className="flex space-x-3 text-xl p-5">
                  <button className="rounded-full bg-gray-300 px-4 py-1 hover:bg-gray-400 cursor-pointer">All</button>
                  <button className="rounded-full bg-gray-300 px-4 py-1 hover:bg-gray-400 cursor-pointer">Albums</button>
                  <button className="rounded-full bg-gray-300 px-4 py-1 hover:bg-gray-400">Artists</button>
                  <button className="rounded-full bg-gray-300 px-4 py-1 hover:bg-gray-400">Genre</button>
               </div>
            </div>
         </div>
      </div>
   )
}

export default Home;