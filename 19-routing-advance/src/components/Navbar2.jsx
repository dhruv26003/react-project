import { ArrowLeft, ArrowRight, Backpack, SkipBack } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
const Navbar2 = () => {
    const navigate = useNavigate()

    return (
        <div>
            <button className='bg-cyan-700 px-5 py-2 rounded m-2 cursor-pointer active:scale-95' onClick={() => navigate('/')}>
                Return to home page
            </button>
            <button className='bg-cyan-700 px-5 py-2 rounded m-2 cursor-pointer active:scale-95' onClick={() => navigate(-1)}>
                <ArrowLeft />
            </button>
            <button className='bg-cyan-700 px-5 py-2 rounded m-2 cursor-pointer active:scale-95' onClick={() => navigate(+1)}>
                <ArrowRight />
            </button>
        </div>
    )
}

export default Navbar2