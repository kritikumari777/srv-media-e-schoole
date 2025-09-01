import "./eSchool.css"
import rightLeaf from './../assets/rightLeaf.svg'
import leftLeaf from './../assets/leftLeaf.svg';
const Card1 = ({text1, text2, text3}) => {
  return (
    <div className="es-trust-badge">
      <div className="es-laurel-wreath">
          <img src={rightLeaf} alt="rightLeaf" className="es-leaf-left" />
          <img src={leftLeaf} alt="leftLeaf" className="es-leaf-right"/>
        <div className="es-badge-content">
          <div className="es-badge-text">
            <span className="es-text1">{text1}</span>
            <span className="es-text2">{text2}</span>
            <span className="es-text3">{text3}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card1
