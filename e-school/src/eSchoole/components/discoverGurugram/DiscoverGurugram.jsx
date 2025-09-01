import Button from "../../utillComponents/Button"
import "./../discoverGurugram/discover-gurugram.css"
import ImagComponent from "../../utillComponents/ImagComponent"
import data from '../../content/data.json'
const DiscoverGurugram = () => {
  const handleSubmit = () =>{
    alert("Sucessfull  Submited !!!")
  }
  const { discoverImg } = data.participatingSchools;
  return (
    <section className="es-discover-section">
      <div className="es-discover-container">
        {/* Left Section */}
        <div className="es-left-section">
          <div className="es-event-info">
            <h1>Discover Gurugram's <br /> Top 30+ Schools</h1>
            <p className="es-subtitle">ALL IN ONE PLACE</p>
            <div className="es-event-details-box">
              <div className="es-detail-item">
                <span className="es-label">Apparel House</span>
                <span className="es-value">Sec 44, Gurugram</span>
              </div>
              <div className="es-detail-item">
                <span className="es-label">2-3 August 2025</span>
                <span className="es-value">Sat-Sun | 10AM - 6PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="es-middle-section">
          <div className="es-image-grid-container">
            <div className="es-image-grid">
              {/* First set of images */}
              {discoverImg.map((item) => (
                <ImagComponent key={`first-${item.id}`}
                  icon={item.icon} />
              ))}
              {/* Duplicate set for seamless cycle */}
              {discoverImg.map((item) => (
                <ImagComponent key={`second-${item.id}`}
                  icon={item.icon} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="es-right-section">
          <div className="es-inquiry-form">
            <h2>Enquire Now</h2>
            <form onSubmit={handleSubmit}>
              <input 
                type="text" 
                name="name"
                value={""}
                // onChange={handleInputChange}
                placeholder="Parent's Name" 
              />
              <input 
                type="tel" 
                name="phone"
                value={""}
                // onChange={handleInputChange}
                placeholder="Phone number" 
              />
              <input 
                type="text" 
                name="grade"
                value={""}
                // onChange={handleInputChange}
                style={{ paddingBottom: "50px" }} 
                placeholder="Which grade are you looking for?" 
              />
              <Button text="SUBMIT" />
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DiscoverGurugram
