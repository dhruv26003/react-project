import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext';

const Button = () => {
    const [theme, setTheme] = useContext(ThemeDataContext);
    const changtheme = () => {
        setTheme('dark')
    }
    return (
        <div>
            <button onClick={changtheme}>Chang theme{setTheme}</button>
        </div>
    )
}

export default Button