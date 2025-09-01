import React from 'react'
import Card2 from '../../utillComponents/Card2'
import data from '../../content/data.json'
import "./choose-schools.css"

const ChooseSchools = () => {
  const { title, cards } = data.chooseSchools;

  return (
    <div className="es-choose-schools-container">
      <div className="es-choose-schools-header">
        <h2>{title}</h2>
      </div>
      <div className="es-choose-schools-cards">
        {cards.map((card) => (
          <Card2
            key={card.id}
            image={card.image}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </div>
  )
}

export default ChooseSchools
