import React from 'react'
import { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)

  function increaseNum() {
    setNum(num + 1)
  }
  function decreaseNum() {
    setNum(num - 1)
  }
  function JumpNum() {
    setNum(num + 1000)
  }
  return (
    <div>
      <h1>{num}</h1>
      <button className='plus' onClick={increaseNum}>+</button>
      <button className='minise' onClick={decreaseNum}>-</button>
      <button onClick={JumpNum}> Increas by 5</button>
    </div>
  )
}

export default App
