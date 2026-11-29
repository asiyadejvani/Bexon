import { useEffect, useState } from "react";
import { GoArrowUp } from "react-icons/go";
import "./ScrollTop.css";

// Neeche right corner wala arrow: scroll ke saath gol line bharti hai aur % dikhata hai
function ScrollTop() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.round((scrolled / total) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <button
      className={progress > 3 ? "scroll-top show" : "scroll-top"}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
    >
      <svg viewBox="0 0 56 56">
        <circle className="track" cx="28" cy="28" r={radius} />
        <circle
          className="bar"
          cx="28"
          cy="28"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="st-arrow">
        <GoArrowUp />
      </span>
      <span className="st-percent">{progress}%</span>
    </button>
  );
}

export default ScrollTop;
