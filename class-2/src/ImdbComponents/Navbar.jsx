import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className="flex items-center space-x-8 ">
        <Link to="/">
            <img className="w-28" src={''}  alt="logo"></img>
        </Link>

        <Link to="/" className="text-blue-500 text-3xl font-bold">Movies</Link>
        <Link to="/watchlist" className="text-blue-500 text-3xl font-bold">WatchList</Link>
    </div>
  )
}

export default Navbar