import React from 'react'

const Card = (props) => {
    console.log(props)
  return (
    <div className='bg-white text-black inline-block p-6 text-centre rounded'>
        <img src={props.pic} alt="" />
        <h1>{props.age}</h1>
        <h2>{props.username}</h2>
        <h2>{props.xity}</h2>
        <h4>{props.profession}</h4>
        <button>Submit</button>
    </div>
  )
}

export default Card