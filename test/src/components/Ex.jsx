import React from 'react'
import Ex2 from '.components/Ex2'

const Ex = (props) => {
  return (
    <>
    <div>I am a Example</div>
    <Ex2 user = {props.name} />
    </>
    
  )
}

export default Ex