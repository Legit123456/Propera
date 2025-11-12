import React from 'react'
import FooterImg from '../assets/FooterImage.png'

const Footer = () => {
  return (
    <footer className="flex gap-90 flex-row-reverse px-10 py-10 bg-gray-200 text-gray-400">
      <div className="flex flex-col md:flex-row justify- items-center">
        <div className="space-x-6 mt-4 md:mt-0 text-sm">
          <a href="#" className="hover:text-white">hello@figma.com</a>
          <a href="#" className="hover:text-white">Instagram</a>
          <a href="#" className="hover:text-white">X</a>
          <a href="#" className="hover:text-white">Linkedin</a>
        </div>
        <p className="text-center text-xs mt-6">Terms & Conditions Privacy</p>
      </div>
      <img src={FooterImg} alt="" />
    </footer>
  );
}

export default Footer
