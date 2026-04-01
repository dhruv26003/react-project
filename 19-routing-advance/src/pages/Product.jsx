import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
    return (
        <div>
            <div className='flex justify-center p-10 flex-wrap gap-10'>
                <button className='bg-cyan-800 py-2 px-4 rounded-lg text-white font-bold'>  <Link to="/product/men"> Man Category  </Link></button>
                <button className='bg-cyan-800 py-2 px-4 rounded-lg text-white font-bold'>  <Link to="/product/women"> Women Category  </Link></button>
                <button className='bg-cyan-800 py-2 px-4 rounded-lg text-white font-bold'>  <Link to="/product/kids"> kids Category  </Link></button>
            </div>
            <Outlet />
        </div>
    )
}

export default Product