import React from 'react'

const App = () => {
  // local storage is used to store data in the browser. It is a key-value pair storage. It is a synchronous storage. It is a string storage. It is a permanent storage. It is a client-side storage. It is a web storage. It is a local storage.
  const user = {
    name: "Dhruv",
    age: 22,
    city: "Ahmedabad"
  }

  localStorage.setItem("user", JSON.stringify(user))
  const data = localStorage.getItem("user")
  console.log(JSON.parse(data))
  // End local storage

  return (
    <div>
      App
    </div>
  )
}

export default App
