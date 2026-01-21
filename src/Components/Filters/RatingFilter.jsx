import React from 'react'

const RatingFilter = ({rating,setRating}) => {
  return (
    <div>
      <select value={rating} onChange={(e)=>setRating(e.target.value)}
        className='border-2 border-black rounded-md w-[200px]' >
        <option value="All">All Ratings</option>
        <option value="4">4 & above</option>
        <option value="3">3 & above</option>
        <option value="2">2 & above</option>
      </select>
    </div>
  )
}

export default RatingFilter
