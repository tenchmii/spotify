import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './Component/Register';
import Login from './Component/Login';
import Home from './Component/Home';
import Profile from './Component/Profile';


const App = () => {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} /> 
          <Route path='/home' element={<Home/>}/>
          <Route path='/profile' element={<Profile/>}/>

        </Routes>
    </Router>
  );
};

export default App;
