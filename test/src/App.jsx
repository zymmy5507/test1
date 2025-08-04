// import React, { useState } from 'react'
// import { createWebSocketModuleRunnerTransport } from 'vite/module-runner';

// export const App = () => {
//   const [username,setusername] = useState("");
//   const submitHandler = (e) => {
//     e.preventDefault();
//     console.log(username);
//   }
//   return (
//     <div>
//       <form onSubmit={(e) => {
//         submitHandler(e);
//       }}>
//         <input
//         value={username}
//         onChange={(e) => {
//           setusername(e.target.value)
//         }}
//          type="text" placeholder='Enter your name' />
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App;


// import React, { useState } from 'react'

// export const App = () => {
//   const [username, setusername] = useState("");
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(username)
//     setusername('')
//   }
//   return (

//     <form onSubmit={(e) => {
//       handleSubmit(e)
//     }}>
//       <div className='text-4xl'>Form Handling</div>

//       <input 
//       value={username}
//       onChange={(e) => {
//         setusername(e.target.value)
//       }}
//        type="text" placeholder='Enter your name' />
//       <button>Submit</button>
//     </form>
//   )
// }

// export default App;


import React from 'react'
// import Header from './components/Header'
import Card from './components/Card'

const users = [
  {
    "name": "Aarav Mehta",
    "age": 28,
    "city": "Mumbai",
    "profession": "Software Engineer",
    "profilePic": "https://randomuser.me/api/portraits/men/45.jpg"
  },
  {
    "name": "Sneha Sharma",
    "age": 25,
    "city": "Delhi",
    "profession": "Graphic Designer",
    "profilePic": "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    "name": "Rohan Verma",
    "age": 32,
    "city": "Bangalore",
    "profession": "Data Analyst",
    "profilePic": "https://randomuser.me/api/portraits/men/52.jpg"
  },
  {
    "name": "Priya Desai",
    "age": 27,
    "city": "Pune",
    "profession": "Marketing Manager",
    "profilePic": "https://randomuser.me/api/portraits/women/72.jpg"
  },
  {
    "name": "Karan Joshi",
    "age": 30,
    "city": "Ahmedabad",
    "profession": "Civil Engineer",
    "profilePic": "https://randomuser.me/api/portraits/men/61.jpg"
  }
]



const App = () => {

  return (
    <div className='p-10'>
      {users.map(function(ele,id) {
        return <Card key={id} username = {ele.name} age ={ele.age} xity = {ele.city} profession = {ele.profession} pic = {ele.pic}/>
      })}
    </div>
  )
}

export default App