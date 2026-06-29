import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="footer-logo">PLUTONIUM</div>
        <p>© {new Date().getFullYear()} Plutonium. All rights reserved.</p>
      </div>

      <div className="footer-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Contact</a>
        <a href="#">Shipping</a>
      </div>

      <div className="footer-social">
        <a href="#" className="social-btn">
          <img src="twit.svg" alt="Twitter" className="social-icon" />
        </a>
        <a href="#" className="social-btn">
          <img src="insta.svg" alt="Instagram" className="social-icon" />
        </a>
        <a href="#" className="social-btn">
          <img src="msg.svg" alt="Message" className="social-icon" />
        </a>
        <a href="#" className="social-btn">
          <img src="download.svg" alt="Download" className="social-icon" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
