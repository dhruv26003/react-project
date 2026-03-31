import React from 'react'
import { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const submitHandler = (e) => {
    e.preventDefault()
    console.log('Form Submited bye', title);
    setTitle('')
  }

  return (
    <div>
      <h1>form </h1>
      <form action="" onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input type="text" placeholder='Enter your name ' value={title} onChange={(e) => {
          setTitle(e.target.value);
        }} />

        <button>click here</button>
      </form>
    </div>
  )
}

export default App
