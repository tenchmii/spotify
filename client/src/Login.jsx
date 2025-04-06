import { useState } from "react";
import { Link, useNavigate, } from "react-router-dom";
import Axios from "axios";

function app() {
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const navigate = useNavigate();

   const Login = (e) => {
      e.preventDefault();
      Axios.post("http://localhost:3001/login", { email, password })
         .then((response) => {
            console.log(response);
            if (response.data && response.data.user) {
               localStorage.setItem("user", JSON.stringify(response.data.user));
               alert("Login successful!");
               navigate("/home");
            } else {
               alert(response.data.message);
            }
            
         })
         .catch((error) => {
            console.error("Login error:", error);
            alert("Login failed!");
         });
   };

   return (
      <div className="w-full min-h-screen bg-black flex flex-col items-center justify-center">
         <form onSubmit={Login} className="flex flex-col space-y-8 w-1/4 mx-auto text-2xl text-white">
            <h1 className="text-5xl font-bold text-center">Login</h1>
            <input type="email" onChange={(e) => setEmail(e.target.value)} className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="Email" />
            <input type="password" onChange={(e) => setPassword(e.target.value)} className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="Password" />
            <button type="submit" className="bg-green-500 rounded-full px-5 py-3 font-bold">Continue</button>
            <span className="text-lg">Don't have an account yet? <Link to="/">Sign Up</Link></span>
         </form>
      </div>
   );
};

export default app;
