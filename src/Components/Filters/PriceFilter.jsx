import React from 'react'

const PriceFilter = ({minprice,setMinprice,maxprice,setMaxprice}) => {
  return (
    <div className='gap-2  flex flex-col md:flex-row'>
      <input type="number" placeholder='min price' value={minprice} onChange={(e)=>setMinprice(e.target.value)} 
      className='border-2 border-black rounded-md mx-[10px] px-2 w-[200px] md:w-[150px]' />
      <input type="number" placeholder='max price' value={maxprice} onChange={(e)=>setMaxprice(e.target.value)} 
      className='border-2 border-black rounded-md mx-[10px] px-2 w-[200px] md:w-[150px]'/>
    </div>
  )
}

export default PriceFilter
