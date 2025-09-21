import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Komponentlar va sahifalarni import qilish
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Search from './pages/Search';
import Post from './pages/Post';
import Selfie from './pages/Selfie';
import Reels from './pages/Reels';
import Chats from './pages/Chats';
import Assistant from './pages/Assistant';
import Profile from './pages/Profile';
import Register from './pages/Register';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/post" element={<Post />} />
          <Route path="/selfie" element={<Selfie />} />
          <Route path="/reels" element={<Reels />} />
          <Route path="/chats" element={<Chats />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
