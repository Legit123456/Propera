import React from 'react'
import CTAcontent from '../assets/CTA-content.png'

const DownloadSection = () => {
  
    return (
    <section className="px-10 py-20 bg-white">
      <div className="rounded-2xl overflow-hidden shadow-lg flex flex-col md:flex-row">
        <img
          src={CTAcontent}
          alt="Download Etran"
          className="w-full object-cover"
        />
        {/* <div className="p-8 flex flex-col justify-center bg-gradient-to-right from-purple-100 to-purple-200">
          <p className="text-gray-700 mb-6">Download Etran and manage everything from your phone.</p>
          <button className="bg-accent text-dark px-6 py-3 rounded-lg font-semibold w-max hover:opacity-90">
            Get Started
          </button>
        </div> */}
      </div>
    </section>
  );
}

export default DownloadSection