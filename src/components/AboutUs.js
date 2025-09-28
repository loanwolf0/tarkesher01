import { Link } from 'react-router-dom';
import "./AboutUsStyles.css";
import { companyInfo } from '../utils/common.utilt';

function AboutUs() {


  return (
    <div className="about-container">
      <div className="hero-banner">
        <div className="hero-overlay">
          <h1 className="hero-title">Discover India with {companyInfo.full_name}</h1>
        </div>
      </div>
      <div className="content-section">
        <h1 className="section-title">Our History</h1>
        <p>
          Established in the heart of Delhi, {companyInfo.full_name} started as a passion project to make travel effortless and memorable. From humble beginnings, we’ve grown into a trusted car rental service, connecting travelers to iconic destinations like Khatu Shyam, Manali, and Varanasi. Our dedication to quality vehicles and exceptional service has built a legacy of trust and adventure.
        </p>
        <h1 className="section-title">Our Mission</h1>
        <p>
          Our mission is to deliver seamless, affordable, and safe car rental experiences from Delhi to India’s most cherished destinations. Whether you’re heading to the spiritual serenity of Vrindavan or the scenic beauty of Mussoorie, we strive to make every journey comfortable, reliable, and unforgettable.
        </p>
        <h1 className="section-title">Our Service</h1>
        <p>
          We specialize in car rentals from Delhi to select destinations like Jaipur, Ujjain, and Chandigarh. Our transparent pricing includes GST, fuel, insurance, tolls, and driver allowances, ensuring no surprises. With well-maintained vehicles, experienced drivers, and curated routes, we offer a premium travel experience tailored to your needs.
        </p>
        <div className="contact-button">
          <Link to="/contact">
            <button>Contact Us</button>
          </Link>
        </div>
      </div>
      <footer className="about-footer">
        <p className="footer-text">{companyInfo.full_name}</p>
        <p className="footer-text">Address: {companyInfo.address}</p>
        <p className="footer-text">Phone: {companyInfo.phone} | Email: {companyInfo.email}</p>
        <p className="footer-text">Website: {companyInfo.website}</p>
        <img src="https://via.placeholder.com/100?text=Company+Logo" alt="Company logo" className="footer-logo" />
      </footer>
    </div>
  );
}

export default AboutUs;