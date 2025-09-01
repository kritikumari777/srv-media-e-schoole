
import Appointments from "./appointment/Appointments"
import ChooseSchools from "./chooseSchools/ChooseSchools"
import DiscoverGurugram from "./discoverGurugram/DiscoverGurugram"
import Footer from "./footer/Footer"
import Header from "./header/Header"
import ParticipatingSchools from "./participatingSchools/ParticipatingSchools"
const Home = () => {
  return (
    <div>
      <Header/>
      <DiscoverGurugram/>
      <ParticipatingSchools/>
      <ChooseSchools/>
      <Appointments/>
      <Footer/>
    </div>
  )
}

export default Home
