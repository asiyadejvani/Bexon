import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import "./Marquee.css";

// Chalti hui patti (infinite slider). reverse = ulti taraf chale
function Marquee({ children, speed = 30, reverse = false, className = "" }) {
  const wrap = useRef(null);
  const track = useRef(null);
  const tween = useRef(null);

  useGSAP(
    () => {
      // track mein content 2 baar hai, is liye -50% tak le ja kar repeat
      tween.current = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        {
          xPercent: reverse ? 0 : -50,
          duration: speed,
          ease: "none",
          repeat: -1,
        }
      );
    },
    { scope: wrap }
  );

  return (
    <div
      className={`marquee ${className}`}
      ref={wrap}
      onMouseEnter={() => tween.current?.pause()}
      onMouseLeave={() => tween.current?.play()}
    >
      <div className="marquee-track" ref={track}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Marquee;
