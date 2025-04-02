import {Link, useNavigate} from 'react-router-dom';
import Axios from 'axios'
import { useState } from 'react';

function App(){
   const [usernameReg, setUsernameReg] = useState("");
   const [emailReg, setEmailReg] = useState("");
   const [passwordReg, setPasswordReg] = useState("");
   const navigate = useNavigate(); 


 
   const Register = (e) => {
      e.preventDefault(); 
      Axios.post('http://localhost:3001/register', {
        username: usernameReg,
        email: emailReg,
        password: passwordReg,
      }).then((response) => {
        console.log(response);
        alert(`Registered! Welcome,  ${response.data.username}!`);
        console.log("before navigate");
        navigate("/login");
        console.log("after navigate");
      }).catch((error) => {
        console.error("Registration error:", error);
        alert("Registration failed!");
      });
    }
 
   return(
      <div className="w-full min-h-screen bg-black flex flex-col items-center justify-center">
         <form onSubmit={Register}className="flex flex-col space-y-8 w-1/4 mx-auto text-2xl text-white text-center">
            <h1 className="text-5xl font-bold">Register</h1>
            <input type="text" onChange={(e) => {setUsernameReg(e.target.value);}} className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="What should we call you?" />
            <input type="email" onChange={(e) => {setEmailReg(e.target.value);}} name="email" className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="Email" />
            <input type="password" onChange={(e) => {setPasswordReg(e.target.value);}} className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="Create your password" />
            <button  type='submit' className="bg-green-500 rounded-full px-5 py-3 font-bold">Continue</button>
            <span className="text-lg">Already on spotify? <Link to='/login' >Log in</Link></span>

         </form>
      </div>
   )
}
export default App;