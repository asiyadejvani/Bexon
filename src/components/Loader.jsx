import { useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import images from "../data/images";
import "./Loader.css";

// Page khulte waqt: logo + 0% se 100% counter, phir parda upar chala jata hai
function Loader({ onDone }) {
  const ref = useRef(null);
  const [percent, setPercent] = useState(0);

  useGSAP(
    () => {
      document.body.classList.add("no-scroll");
      const counter = { value: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove("no-scroll");
          onDone();
        },
      });

      tl.from(".loader-logo", { opacity: 0, scale: 0.8, duration: 0.6 })
        .to(
          counter,
          {
            value: 100,
            duration: 1.6,
            ease: "power2.inOut",
            onUpdate: () => setPercent(Math.round(counter.value)),
          },
          0
        )
        .to(".loader-bar span", { width: "100%", duration: 1.6, ease: "power2.inOut" }, 0)
        .to(".loader-inner", { opacity: 0, y: -30, duration: 0.4 })
        .to(ref.current, { yPercent: -100, duration: 0.8, ease: "power4.inOut" });
    },
    { scope: ref }
  );

  return (
    <div className="loader" ref={ref}>
      <div className="loader-inner">
        <img className="loader-logo" src={images.logo} alt="Bexon" />
        <div className="loader-bar">
          <span></span>
        </div>
        <p className="loader-percent">{percent}%</p>
      </div>
    </div>
  );
}

export default Loader;
