import React from 'react'
import { NavLink } from 'react-router-dom'
import Layout from '../Components/Layout/Layout';

const Success = () => {
  const orderId = Math.floor(100000 + Math.random() * 900000);
  return (
    <>
      <Layout>
        <div className='flex flex-col w-full items-center m-6 font-medium text-xl gap-2'>
          <h1>Order Placed Success Fully</h1>
          <p>Order ID : #{orderId}</p>
          <p>Thanks for shopping</p>
          <NavLink to='/' className='bg-emerald-700 px-4  py-[5px] text-white rounded-md mt-[20px]'>Back to products</NavLink>
        </div>
      </Layout>
    </>
  )
}

export default Success
