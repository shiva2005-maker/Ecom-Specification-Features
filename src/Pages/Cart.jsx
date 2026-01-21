import React from 'react'
import Layout from '../Components/Layout/Layout'
import { useCart } from "../Context/CartContext"
import { NavLink } from 'react-router-dom';

const Cart = () => {

  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();
  //console.log(cart);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <>
      <Layout>

        <div className=' w-full  min-h-[82vh] flex flex-col p-2 '>
          {cart.length === 0
            ? <h1 className='text-center font-bold text-2xl '>Cart Empty <br /> <a href="/">Add products</a></h1>
            : <h1 className='text-center font-bold text-2xl '>Cart Items</h1>}
          <div className='flex flex-row flex-wrap my-[20px] w-[90%] gap-4 mx-auto '>

            {cart.length > 0 && (
              cart.map((item) => (
                <div key={item.id} className='rounded-md p-2 w-[230px] flex flex-col bg-slate-100 text-black text-[18px] drop-shadow-md transition delay-150 duration-200 ease-in-out hover:-translate-y-1 hover:scale-109 m-2'>
                  <div>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[220px] object-contain rounded-xl"
                    />

                  </div>
                  <div className='mb-[10px]'>
                    <h3>{item.title}</h3>
                    <p>Price:${item.price}</p>
                    <p>Qty : {item.qty}</p>
                  </div>
                  <div className='mt-auto flex flex-row gap-2 justify-between '>
                    <button onClick={() => removeFromCart(item.id)}
                      className='bg-slate-300 active:bg-slate-500 px-[10px] py-[1px] rounded-md text-black font-noraml shadow-md '>Remove</button>
                    <div className='bg-slate-300 active:bg-slate-500  px-[10px] rounded-md text-black font-noraml shadow-md '>
                      <button onClick={() => decreaseQty(item.id)}
                        className='px-2 cursor-pointer '>-</button>
                      <span>/</span>
                      <button onClick={() => increaseQty(item.id)}
                        className='px-2 cursor-pointer '>+</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className='flex flex-col gap-2 items-end mt-auto'>

            <h2 className='font-bold text-xl'>Total:${total}</h2>
            <NavLink to='/checkout' className='bg-emerald-700 hover:bg-emerald-800 px-[10px] py-[5px] rounded-md text-white font-medium'>Proceed to checkout</NavLink>
          </div>
        </div>

      </Layout>
    </>
  )
}

export default Cart
