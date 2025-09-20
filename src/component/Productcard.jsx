import React, { useState } from 'react';
import bgVideo from '../assets/bg.mp4';
import hero from '../assets/hero.jpg';
import ranger from '../assets/ranger.jpg';
import atlas from '../assets/atlas.jpg';
import electric from '../assets/electric.jpg';

const ProductCard = () => {
  const [selectedCycle,setSelectedCycle]=useState(null);

  const cycles = [
    { id: 1, name: 'Hero Spirit', pricePerHour: 100, image: hero },
    { id: 2, name: 'Ranger', pricePerHour: 200, image: ranger },
    { id: 3, name: 'Atlas', pricePerHour: 300, image: atlas },
    { id: 4, name: 'Electric', pricePerHour: 400, image: electric },
  ];
  const openModel=(cycle)=>
    setSelectedCycle(cycle);
  
  const closeModel=()=>
    setSelectedCycle(null);
  


  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Overlay content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full bg-black/40">
        <h1 className="text-3xl font-bold text-white">Available Cycles</h1>

        {/* Grid of cycle cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 px-6 w-full">
          {cycles.map((cycle) => (
            <div
              key={cycle.id}
              className="bg-white/30 backdrop-blur-md rounded-2xl shadow-lg p-4 flex flex-col items-center text-center transition-transform transform hover:scale-105"
            >
              <img
                src={cycle.image}
                alt={cycle.name}
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <h2 className="text-lg font-semibold text-white">{cycle.name}</h2>
              <p className="text-gray-200">₹{cycle.pricePerHour}/hour</p>
              <button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition" 
              onClick={()=>openModel(cycle)}>
                Rent Your Cycle
              </button>
            </div>
          ))}
        </div>
      </div>
      {selectedCycle && (
        <div className='fixed inset-0 flex justify-center items-center bg-black/20 z-50'
        onClick={closeModel}>
            <div className='bg-white rounded-2xl p-6 w-80 max-w90 text-center relative'
            onClick={(e)=>e.stopPropagation()}>
                <h2 className='text-2xl font-bold'>{selectedCycle.name}</h2>
                <p className='mb-2'>price=${selectedCycle.pricePerHour}/hour</p>
                <img src={selectedCycle.image} alt={selectedCycle.name}
                className='w-full h-40 rounded-2xl object-cover mb-4'/>
                <p className='text-gray-300 mb-4 font-black text-black-600'>
                    contact : <a href="tel-8577543345" className='text-blue-300 hover:text-blue-400 hover:underline'>9315029516</a>
                </p>
                <button className='bg-red-500 rounded-2xl font-bold py-4 px-2 hover:bg-red-400 transition' 
                onClick={closeModel}>Close</button>

            </div>

        </div>
      )}
    </div>
  );
};

export default ProductCard;
