import React, { useEffect, useState } from 'react'

const App = () => {

  // const [num, setNum] = useState(0)
  // const [num2, setNum2] = useState(0)

  // useEffect(() => {
  //   console.log('useEffect called')
  // }, [num])

  // useEffect(() => {
  //   console.log('useEffect Num2 running')
  // }, [num2])

  // return (
  //   <div>
  //     <h1>Num={num}</h1>
  //     <h1>Num1={num2}</h1>
  //     <button onClick={() => {
  //       setNum(num + 1)
  //     }}>Click me</button>
  //     <button onClick={() => {
  //       setNum2(num2 + 10)
  //     }}> num2 press</button>
  //   </div >
  // )
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aChange() {
    console.log('a change')
  }

  function bChange() {
    console.log('b ki value chang ho gayi hai')
  }

  useEffect(() => {
    aChange()
  }, [a])
  useEffect(() => {
    bChange()

  }, [b])

  return (
    <div>
      <h1>a is {a}</h1>
      <h1>b is {b}</h1>
      <button onClick={() => setA(a + 1)}>Change a</button>
      <button onClick={() => setB(b - 1)}>Change b</button>
    </div>
  )

}

export default App
