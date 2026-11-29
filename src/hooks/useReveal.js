import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

// Jis element par "reveal" class ho, wo scroll par neeche se fade ho kar aata hai
export default function useReveal(scopeRef) {
  useGSAP(
    () => {
      ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: (items) =>
          gsap.to(items, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
          }),
      });
      // images load hone ke baad positions dobara calculate
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      return () => window.removeEventListener("load", refresh);
    },
    { scope: scopeRef }
  );
}
