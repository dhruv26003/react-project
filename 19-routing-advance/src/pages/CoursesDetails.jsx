import React from 'react'
import { useParams } from 'react-router-dom'

const CoursesDetails = () => {
    const params = useParams()



    return (
        <div> <h1>cource detail id:-{params.id} <br />CoursesDetails</h1></div>
    )
}

export default CoursesDetails