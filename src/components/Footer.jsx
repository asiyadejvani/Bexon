import images from "../data/images";
import ArrowBtn from "./ArrowBtn";
import "./Footer.css";

// Landing page ka footer: dark gol kono wala box
function Footer() {
  return (
    <footer className="l-footer">
      <div
        className="l-footer-box"
        style={{ backgroundImage: `url(${images.footerBg})` }}
      >
        <img className="f-img f-left" src={images.footerLeft} alt="" />
        <img className="f-img f-right" src={images.footerRight} alt="" />

        <div className="l-footer-content reveal">
          <span className="sub-title">Your next corporate business theme</span>
          <h2>Life-time license, free updates and 6 months of free support.</h2>
          <ArrowBtn href="#demos">Get Bexon Now</ArrowBtn>
        </div>

        <div className="l-copyright">
          <p>© All rights reserved by Theme Junction</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
