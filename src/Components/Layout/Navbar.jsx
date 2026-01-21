import React from 'react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../../Context/CartContext'
import { useWishlist } from '../../Context/WishlistContext';
const Navbar = () => {
  const { cart } = useCart();

  const { wishlist } = useWishlist();

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  
  return (
    <div className='flex flex-row justify-between p-4 px-6 md:px-12  font-bold bg-emerald-700  text-white '>
      <div>
        logo
      </div>
      <div className='flex flex-row gap-4'>

        <NavLink to='/'>Products</NavLink>
        <NavLink to='/wishlist'>Wishlist {wishlist.length > 0 ? wishlist.length : ""}</NavLink>
        <NavLink to='/cart'>cart {cart.length > 0 ? cartCount : ""}</NavLink>
      </div>
    </div>
  )
}

export default Navbar
