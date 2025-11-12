import React from 'react'
import HeaderImage from '../assets/Header-Image.png'
import BankImg from '../assets/image449.png'

const Hero = () => {
  return (
    <section className="px-10 py-20 bg-white">
      <div>
        <img className='w-full' src={HeaderImage} alt="" />
        <div className='flex item-center justify-center gap-2 text-base text-grey-500 mt-20'>
          <p className='mt-2'>Powered by</p>
          <img src={BankImg} alt="" />
          <p className='mt-2'> Microfinance Bank</p>
        </div>
      </div>
    </section>
  );
}

export default Hero
