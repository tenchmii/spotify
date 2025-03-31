import {Link} from 'react-router-dom';



const Register = () =>{
   return(
      <div className="w-full min-h-screen bg-black flex flex-col items-center justify-center">
         <form action="" className="flex flex-col space-y-8 w-1/4 mx-auto text-2xl text-white text-center">
            <h1 className="text-5xl font-bold">Register</h1>
            <input type="text" className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="What should we call you?" />
            <input type="email" name="email" className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="Email" />
            <input type="password" className="bg-gray-700 px-5 py-3 rounded-lg" placeholder="Create your password" />
            <button className="bg-green-500 rounded-full px-5 py-3 font-bold">Continue</button>
            <span className="text-lg">Already on spotify? <Link to='/login' >Log in</Link></span>

         </form>
      </div>
   )
}
export default Register;