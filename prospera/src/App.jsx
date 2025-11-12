import React from 'react';
import Header from "./components/Header";
import Hero from "./components/Hero";
import SavingsSection from "./components/SavingsSection";
import ReliableSection from "./components/ReliableSection";
import SoftwareSection from "./components/SoftwareSection";
import DownloadSection from "./components/DownloadSection";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="bg-white text-gray-900">
      <Header />
      <main>
        <Hero />
        <SavingsSection />
        <ReliableSection />
        <SoftwareSection />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
