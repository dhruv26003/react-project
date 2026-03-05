import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
import Navbar from './components/Section1/Navbar'
import { Users } from 'lucide-react'

const App = () => {

  const users = [
    {
      img: "https://images.unsplash.com/photo-1541560052-5e137f229371?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      intro: "",
      color: 'blue',
      tag: "Satisfied"
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661590867485-c67026a70bc7?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      intro: "",
      color: 'lightseagreen',
      tag: "Underserved"
    },
    {
      img: "https://images.unsplash.com/photo-1722149493669-30098ef78f9f?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      intro: "",
      color: 'royalblue',
      tag: "Underbanked"
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661766513512-c32d32da0c06?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      intro: "",
      color: 'pink',
      tag: "Unconditional"
    },
    {
      img: "https://images.unsplash.com/photo-1598221860328-ced5e9b38c68?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      intro: "",
      color: 'black',
      tag: "Average"
    },
  ]

  return (
    <div>
      <Section1 users={users} />
      <Section2 />


    </div>
  )
}

export default App
