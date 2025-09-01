import React from 'react'

const Button = ({text}) => {
  return (
    <div className="es-register-card">
    <div className="es-register-icon">↗</div>
    <button className="es-register-btn">{text}</button>
  </div>
  )
}

export default Button
