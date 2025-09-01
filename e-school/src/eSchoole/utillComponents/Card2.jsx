import "./eSchool.css"

const Card2 = ({ image, title, description }) => {
  return (
    <div className="es-school-card">
      <div className="es-school-card-image">
        <img src={image} alt={title} />
        <div className="es-school-card-overlay">
          <div className="es-school-card-content">
            <h3 className="es-school-card-title">{title}</h3>
            <p className="es-school-card-description">{description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card2
