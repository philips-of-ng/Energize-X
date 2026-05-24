import React from 'react'
import images from '../assets/images'
import { Search, UserCircle, ShoppingBag } from 'lucide-react'

const Navbar = () => {
  return (
    <div className='flex border-4 border-red-600'>

      <div className='flex-1 border-2 border-amber-500'>
        <img src={images.energize_logo} alt="" />
      </div>


      <div className='flex-6 flex align-middle justify-end gap-6'>

        <button>Product</button>

        <button>Contact us</button>


        <div className='flex align-bottom justify-end gap-2.5'>
          <Search />
          <input className='outline-0 border-2 border-gray-400' type="text" placeholder='Search' />
        </div>

        <div>
          <button className='flex gap-2.5 align-middle'>
            Login
            <UserCircle />
          </button>
        </div>


        <button>
          <ShoppingBag />
        </button>

      </div>
    </div>
  )
}

export default Navbar