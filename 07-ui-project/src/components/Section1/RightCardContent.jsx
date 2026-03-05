import React from 'react'

const RightCardContent = (props) => {
    console.log(props.color);

    return (
        <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full text-xl font-semibold h-13 w-13 flex items-center justify-center'>{props.id + 1}</h2>
            <div>
                <p className='text-shadow-2 xs text-xl leading-relaxed  text-white mb-10'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Excepturi in quos est odit, harum voluptatibus!</p>
                <div className='flex justify-between'>
                    <button style={{ backgroundColor: props.color }} className='font-medium px-8 py-2 rounded-full text-gray-300 '>{props.tag} </button>
                    <button className=' text-white font-medium px-3 py-2 rounded-full '><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent
