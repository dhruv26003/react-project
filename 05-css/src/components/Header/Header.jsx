import React from 'react'
import style from './Hearder.module.css'

const Header = () => {
    return (
        <div className={style.header}>
            <h3>React app</h3>
            <button>Login</button>
        </div>
    )
}
export default Header

