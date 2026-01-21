import React from 'react'

const BrandFilter = ({brand,setBrand,list}) => {


    const uniqueBrands = ['All',...new Set(list.map((product)=>product.brand))]
  
    return (
    <>
      <div>
        <select value={brand} onChange={(e)=>setBrand(e.target.value)}
          className='border-2 border-black rounded-md  w-[200px]' >
            
            {uniqueBrands.map((brand) =>{
                return(
                    <option key={brand} value={brand}>{brand}</option>

                )
            })}
        </select>
      </div>
    </>
  )
}

export default BrandFilter
