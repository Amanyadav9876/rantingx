import React from 'react'

const cart = () => {
    const [showPopup, setShowPopup] = useState(false);
      const popupRef = useRef(null);
    
      // Close popup when clicking outside
      useEffect(() => {
        const handleClickOutside = (event) => {
          if (popupRef.current && !popupRef.current.contains(event.target)) {
            setShowPopup(false);
          }
        };
    
        if (showPopup) {
          document.addEventListener("mousedown", handleClickOutside);
        }
    
        return () => {
          document.removeEventListener("mousedown", handleClickOutside);
        };
      }, [showPopup]);
  return (
    <div className='bg-white justify-between py-5 px-5 flex mx-auto border-b-2'>
        <div className='flex items-center font-bold'>YOUR CART

        </div>
        <div className='flex item centre font-bold'>NO ITEM FOUND

        </div>
        <div className=''>Product is not available in this quantity</div>

      
    </div>
  )
}

export default cart
