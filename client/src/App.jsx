import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Register from './Register.jsx';
import Login from './Login.jsx';
import Home from './Home.jsx';
import SearchPage from './SEARCH/SearchPage.jsx';
import Profile from './Profile.jsx';
import GenreDetail from './GENRE/GenreDetail.jsx';
import AlbumDetail from './ALBUM/AlbumDetail.jsx'
import AlbumListing from './ALBUM/AlbumListing.jsx';
import ArtistListing from './ARTIST/ArtistListing.jsx';
import GenreListing from './GENRE/GenreListing.jsx';
import Navbar from './NavBar.jsx';
import ArtistDetail from './ARTIST/ArtistDetail.jsx';

const Layout = ({ children }) => {
  const location = useLocation();
  const hideNavbar = location.pathname === '/' || location.pathname === '/login';

  return (
    <div className='bg-black w-full h-full'>
      {!hideNavbar && <Navbar />}
      <div className='bg-zinc-900 h-full p-5 rounded-xl flex justify-center items-center'>
        {children}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/genredetail" element={<GenreDetail />} />
          <Route path="/albumdetail" element={<AlbumDetail/>} />
          <Route path="/albumlisting" element={<AlbumListing />} />
          <Route path="/artistlisting" element={<ArtistListing />} />
          <Route path="/genrelisting" element={<GenreListing />} />
          <Route path="/artistdetail" element={<ArtistDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
