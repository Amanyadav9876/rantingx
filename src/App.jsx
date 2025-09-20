import React from 'react';
import Navbar from './component/navbar.jsx'
import 'bootstrap-icons/font/bootstrap-icons.css';
import ProductCard  from './component/Productcard.jsx'

function App() {
  return (
    <div className='w-full h-screen '>
      <Navbar />
      <ProductCard/>
    </div>
  );
}

export default App;
