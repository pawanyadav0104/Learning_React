import React from 'react'

function Cards( props) {
  return (
    <div>
         <h2>{props.name}</h2>
    <img
      src={props.img}
      
    />
    <p>{props.tel}</p>
    <p>{props.email}</p>
    </div>
  )
}

export default Cards
