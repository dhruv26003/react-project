import React from 'react'

const App = () => {

  function btnClick() {
    console.log('hello');

  }

  return (
    <div>
      <button onClick={btnClick}>click</button>
    </div>
  )
}

export default App
