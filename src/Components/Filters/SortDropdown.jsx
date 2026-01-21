import React from 'react'

const SortDropdown = ({sort,setSort}) => {
  return (
    <>
      <div>
        <select name="" value={sort} onChange={(e)=>{setSort(e.target.value)}}
          className='border-2 border-black rounded-md w-[200px]' >
            <option value="">sort</option>
            <option value="priceLow">Price:Low - High</option>
            <option value="PriceHigh">Price:High - Low</option>
        </select>
      </div>
    </>
  )
}

export default SortDropdown
