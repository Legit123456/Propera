import React from 'react'
import Logo from '../assets/Logo.png'

const Sidebar = () => {
  return (
    <header className="w-full bg-grey text-black px-10 py-5 flex justify-between items-center fixed top-0 left-0 ">
      <div>
        <img src={Logo} alt="" />
      </div>

      <nav className="hidden md:flex space-x-8 text-sm font-medium">
        <a href="#" className="hover:text-accent">Home</a>
        <a href="#" className="hover:text-accent">About</a>
        <a href="#" className="hover:text-accent">Legal Terms</a>
      </nav>

      <button className="bg-accent text-dark px-5 py-2 rounded-lg font-semibold hover:opacity-90">
        Download
      </button>
    </header>
  );
}

export default Sidebar
