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
      <div className='bg-zinc-900 h-full rounded-xl flex justify-center items-center p-4'>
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
          <Route path="/genre" element={<GenreListing />} />
          <Route path="/genre/:id" element={<GenreDetail />} />
          <Route path={`albums/:id`} element={<AlbumDetail />} />
          <Route path="/albums" element={<AlbumListing />} />
          <Route path="/artist" element={<ArtistListing />} />
          <Route path={`artist/:id`} element={<ArtistDetail />}></Route>
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
