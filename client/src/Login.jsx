import { Link } from "react-router-dom";
const Login = () =>{
   return(
      <div className="w-full min-h-screen bg-black flex flex-col items-center justify-center">
      <form action="" className="flex flex-col space-y-8 w-1/4 mx-auto text-2xl text-white">
         <h1 className="text-5xl font-bold text-center">Login</h1>
         <input type="email" className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="Email" />
         <input type="password"  className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="password" />
         <button className="bg-green-500 rounded-full px-5 py-3 font-bold">Continue</button>  
         <span className="text-lg">Don't have an account yet? <Link to="/">Sign Up</Link></span>

      </form>
   </div>
   )
}
export default Login;