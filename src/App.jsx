import React from 'react'
import {Routes,Route} from 'react-router-dom';
import Products from './Pages/Products'
import Cart from './Pages/Cart';
import Success from './Pages/Success';
import Checkout from './Pages/Checkout';
import ProductDetails from './Pages/ProductDetails';
import Wishlist from './Pages/Wishlist';

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Products/>} />
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/checkout' element={<Checkout/>} />
        <Route path='/success' element={<Success/>} />
        <Route path='/product/:id' element={<ProductDetails/> }/>
        <Route path='/wishlist' element={<Wishlist/>} />
      </Routes>
    </>
  )
}

export default App
