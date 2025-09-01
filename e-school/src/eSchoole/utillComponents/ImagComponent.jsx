import React from 'react'
const ImagComponent = ({icon, id}) => {
  return (
    <div key={id} className="es-image-container">
    <img src={icon} alt="Girl with glasses reading" />
  </div>
  )
}

export default ImagComponent
