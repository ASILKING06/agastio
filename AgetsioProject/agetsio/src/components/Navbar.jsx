import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="bg-gray-800 p-4 flex justify-around text-white text-sm">
    <Link to="/">Home</Link>
    <Link to="/search">Search</Link>
    <Link to="/post">Post</Link>
    <Link to="/selfie">Selfie</Link>
    <Link to="/reels">Reels</Link>
    <Link to="/chats">Chats</Link>
    <Link to="/assistant">AI</Link>
    <Link to="/profile">Profile</Link>
  </nav>
);

export default Navbar;
