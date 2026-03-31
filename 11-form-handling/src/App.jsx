import React from 'react'

const App = () => {

  const submitHandler = (e) => {
    e.preventDefault()
    console.log('Form Submited');

  }

  return (
    <div>
      <h1>form </h1>
      <form action="" onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input type="text" placeholder='Enter your name ' />
        <input type="text" placeholder='Enter your email' />
        <button>click here</button>
      </form>
    </div>
  )
}

export default App
