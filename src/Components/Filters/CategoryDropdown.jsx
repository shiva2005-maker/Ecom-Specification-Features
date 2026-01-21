import React from 'react'

const CategoryDropdown = ({category,setCategory,list}) => {

    

    return (
        <>
            <div>
                <select name="" id="" value={category} onChange={(e) => { setCategory(e.target.value) }}
                    className='border-2 border-black rounded-md w-[200px]' >
                    <option value="All">All category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="HOme & Kitchen">Home & Kitchen</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Grocery">Grocery</option>
                </select>
            </div>
        </>
    )
}

export default CategoryDropdown
