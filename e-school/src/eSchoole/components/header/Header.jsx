import Button from "../../utillComponents/Button"
import logo from "./../../assets/logo 1.svg"
import "./../header/header.css"
import data from '../../content/data.json'
const Header = () => {
  const { title1 } = data.titles;
  return (
    <div>
    <header>
     <Button text={title1}/>
     <img src={logo} alt="logo" className='es-logo'/>
    </header>
    </div>
  )
}

export default Header
