import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>
            <div className='nav'>
                <h3><img src="https://imgs.search.brave.com/uSycLkoQeTeSsdvtm0ncgn1oB2woDkPnldeqs4X-QSM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nbWFydC5jb20v/ZmlsZXMvMjMvUmVh/Y3QtTG9nby1QTkcu/cG5n" alt="" /></h3>
                <div>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </div>
        </div>
    )
}

export default Navbar
