import React, { useState, useRef, useEffect } from 'react';
import { TiThMenu } from "react-icons/ti";
import { MdShoppingCart } from "react-icons/md";

const Navbar = () => {
  const [showMenuPopup, setShowMenuPopup] = useState(false);
  const [showCartPopup, setShowCartPopup] = useState(false);

  const menuRef = useRef(null);
  const cartRef = useRef(null);

  // Close popups when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenuPopup(false);
      }
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setShowCartPopup(false);
      }
    };

    if (showMenuPopup || showCartPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenuPopup, showCartPopup]);

  return (
    <nav>
      {/* Navbar */}
      <div className='bg-white justify-between px-12 py-4 flex mx-auto border-b-2'>
        <h1 className='text-blue-400 font-bold text-2xl'>𝗿𝗲𝗻𝘁𝗶𝗻𝗴𝗫</h1>
        <ul className='flex gap-8 text-lg items-center'>
          <li className="flex items-center">
            <TiThMenu
              onClick={() => setShowMenuPopup(true)}
              className='cursor-pointer text-gray-600 hover:text-black'
            />
            <span className='ml-2'>𝗺𝗲𝗻𝘂</span>
          </li>
          <li className="flex items-center">
            <MdShoppingCart 
              onClick={() => setShowCartPopup(true)} 
              className='cursor-pointer text-gray-600 hover:text-black' 
            />
            <span className='ml-2'>𝗰𝗮𝗿𝘁</span>
          </li>
        </ul>
      </div>

      {/* Menu Popup */}
      {showMenuPopup && (
        <div className='fixed inset-0 z-50'>
          <div
            ref={menuRef}
            className="fixed top-1/2 left-0 w-full h-[30vh] transform -translate-y-1/2 bg-white/30 backdrop-blur-md shadow-xl p-6 flex flex-col justify-center items-center animate-slideDown z-50"
>


            <div className='flex justify-between items-center mb-6 w-full'>
              <button
                onClick={() => setShowMenuPopup(false)}
                className='text-gray-600 hover:text-black text-lg font-bold'
              >
                ✕
              </button>
            </div>
            <ul className='space-y-2 text-lg text-center font-bold'>
              <li className='hover:text-blue-900 cursor-pointer'>home</li>
              <li className='hover:text-blue-900 cursor-pointer'>blog</li>
              <li className='hover:text-blue-900 cursor-pointer'>about</li>
            </ul>
          </div>
          <div className='absolute top-[30%] left-0 w-full h-[70%] bg-opacity-50'></div>
        </div>
      )}

      {/* Cart Popup */}
      {showCartPopup && (
        <div className='fixed inset-0 z-50'>
          <div
            ref={menuRef}
            className="fixed top-1/2 left-0 w-full h-[30vh] transform -translate-y-1/2 bg-white/30 backdrop-blur-md shadow-xl p-6 flex flex-col justify-center items-center animate-slideDown z-50"
>

            <div className='flex justify-between items-center mb-6 w-full'>
              <button
                onClick={() => setShowCartPopup(false)}
                className='text-gray-600 hover:text-black text-lg font-bold'
              >
                ✕
              </button>
            </div>
            <ul className='space-y-2 text-lg text-center font-bold'>
              <li className='hover:text-blue-900 cursor-pointer'>Item 1</li>
              <li className='hover:text-blue-900 cursor-pointer'>Item 2</li>
              <li className='hover:text-blue-900 cursor-pointer'>Item 3</li>
            </ul>
          </div>
          <div className='absolute top-[30%] left-0 w-full h-[70%] bg-opacity-50'></div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
