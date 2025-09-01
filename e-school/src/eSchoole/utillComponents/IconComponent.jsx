import React from 'react'

const IconComponent = ({icon, id}) => {
  return (
    <div key={id}>
      <img src={icon} alt="icon"/>
    </div>
  )
}

export default IconComponent
