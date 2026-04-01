import React from 'react'

const Navbar = (props) => {

    const changeTheme = () => {
        props.setTheme('dark')
    }

    return (
        <div><h1>Click to change the theme </h1>
            <button onClick={changeTheme}>Change Theme</button>
        </div>
    )
}

export default Navbar