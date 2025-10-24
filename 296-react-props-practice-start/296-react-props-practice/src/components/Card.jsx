import React from 'react'

function Card() {
  return (
    <div>
          <div className="card">
      <div className="top">
        <h2 className="name">{name}</h2>
        <Avatar imgURL={imgURL} />
      </div>
      <div className="bottom">
        <Details det={phone} />
        <Details det={email} />
      </div>
    </div>
    </div>
  )
}

export default Card
