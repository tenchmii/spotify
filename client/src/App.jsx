import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './Component/Register';
import Login from './Component/Login';


const App = () => {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} /> 

        </Routes>
    </Router>
  );
};

export default App;
