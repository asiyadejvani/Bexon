import { useRef, useState, useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { RiAwardFill } from "react-icons/ri";
import { HiStar, HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";
import { BsAsterisk, BsCheckCircleFill } from "react-icons/bs";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import useReveal from "../hooks/useReveal";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ArrowBtn from "../components/ArrowBtn";
import Marquee from "../components/Marquee";
import Accordion from "../components/Accordion";
import images from "../data/images";
import {
  landingLinks,
  heroFeatures,
  marqueeWords,
  demos,
  innerRow1,
  innerRow2,
  keyFeatures,
  testimonials,
  faqs,
} from "../data/landing";
import "./Landing.css";

function Landing() {
  const page = useRef(null);
  const { loading } = useOutletContext();
  const startDelay = useRef(loading ? 2.8 : 0.2); // pehli baar loader ka intezar
  useReveal(page);

  // ---------- Hero animation ----------
  useGSAP(
    () => {
      const split = new SplitText(".hero-title", { type: "words,chars" });
      const tl = gsap.timeline({ delay: startDelay.current });

      tl.from(".hero-badge", { y: 30, opacity: 0, duration: 0.6 })
        .from(split.chars, {
          y: 80,
          opacity: 0,
          rotateX: -90,
          stagger: 0.025,
          duration: 0.8,
          ease: "back.out(1.7)",
        }, "-=0.2")
        .from(".hero-btn", { y: 30, opacity: 0, duration: 0.6 }, "-=0.4")
        .from(".hero-demo-1", { x: -200, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.6")
        .from(".hero-demo-2", { x: 200, opacity: 0, duration: 1, ease: "power3.out" }, "<");

      // demo images halki si upar neeche tairti rehti hain
      gsap.to(".hero-demo-1", { y: -20, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: startDelay.current + 1.5 });
      gsap.to(".hero-demo-2", { y: 20, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: startDelay.current + 1.5 });

      return () => split.revert();
    },
    { scope: page }
  );

  return (
    <div ref={page}>
      {/* ================= HERO (header isi ke andar) ================= */}
      <section className="l-hero-wrap" id="top">
        <div className="l-hero" style={{ backgroundImage: `url(${images.heroBg})` }}>
          <Header links={landingLinks} btnText="Buy Now" btnHref="#demos" />

          <div className="l-hero-content">
            <span className="hero-badge">
              <RiAwardFill /> Recognized for Excellence
            </span>
            <h1 className="hero-title">Prestige Corporate Business HTML Template</h1>
            <div className="hero-btn">
              <ArrowBtn href="#demos">Explore Demos</ArrowBtn>
            </div>
          </div>

          <img className="hero-demo hero-demo-1" src={images.heroDemo1} alt="demo preview" />
          <img className="hero-demo hero-demo-2" src={images.heroDemo2} alt="demo preview" />
        </div>
      </section>

      {/* ================= FEATURE STRIP + MINI SLIDER ================= */}
      <section className="l-strip">
        <div className="container">
          <div className="strip-grid">
            {heroFeatures.map((f) => (
              <div className="strip-item reveal" key={f.title}>
                <span className="strip-icon">
                  <img src={f.icon} alt="" />
                </span>
                <h4>{f.title}</h4>
              </div>
            ))}
          </div>
        </div>

        <Marquee speed={25} className="word-marquee">
          {marqueeWords.map((w) => (
            <span className="word-item" key={w}>
              {w} <BsAsterisk className="word-star" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* ================= DEMOS ================= */}
      <section className="l-demos section-gap" id="demos">
        <div className="container">
          <div className="sec-title center reveal">
            <span className="sub-title">Pre-Built Homepages</span>
            <h2>
              Explore <span>11+</span> ready-to-use websites for Corporate Business
            </h2>
            <p>
              Clean, modern layouts with easy navigation. Pick a demo, import it and
              start building your business website in minutes.
            </p>
          </div>

          <div className="demo-grid">
            {demos.map((d) => (
              <DemoCard key={d.title} demo={d} />
            ))}
          </div>

          <div className="center-btn reveal">
            <ArrowBtn href="#features">Get Bexon Now</ArrowBtn>
          </div>
        </div>
      </section>

      {/* ================= FEATURES (bento) ================= */}
      <section className="l-features section-gap" id="features">
        <img className="bg-pattern p-left" src={images.pattern2} alt="" />
        <img className="bg-pattern p-right" src={images.pattern3} alt="" />
        <div className="container">
          <div className="sec-title center reveal">
            <span className="sub-title">Kye Features</span>
            <h2>
              Deliver a better user experience with <span>powerful features</span>
            </h2>
          </div>

          <div className="bento">
            <div className="bento-card big reveal">
              <div className="bento-text">
                <img className="bento-icon" src="/images/elementor.svg" alt="" />
                <h3>Over 100+ elements & blocks in Elementor page builder</h3>
                <p>Design visually with a drag-and-drop builder that stays responsive on every screen.</p>
                <ul className="check-list">
                  {["Drag and drop editor", "Widgets for every purpose", "No coding required", "Header & footer builder", "Fully responsive", "Fast performance"].map((t) => (
                    <li key={t}><BsCheckCircleFill /> {t}</li>
                  ))}
                </ul>
              </div>
              <img className="bento-img" src="/images/elementor.webp" alt="Elementor" />
            </div>

            <div className="bento-card reveal">
              <img className="bento-icon light-icon" src="/images/one-click-import.svg" alt="" />
              <h3>One-Click Demo import & quick setup</h3>
              <p>One click copies the full layout, content and design of any demo.</p>
              <img className="bento-img" src="/images/one-click-import.webp" alt="One click import" />
            </div>

            <div className="bento-card reveal">
              <img className="bento-icon" src="/images/contact-form-7.svg" alt="" />
              <h3>Integrated Contact Form 7 for smooth communication</h3>
              <p>Spam protection, custom fields and third-party integrations built in.</p>
            </div>

            <div className="bento-card reveal">
              <img className="bento-icon light-icon" src="/images/resposive.svg" alt="" />
              <h3>Optimized for Mobile-First experience</h3>
              <p>Fast loading and layouts that adapt perfectly to any device.</p>
              <img className="bento-img" src="/images/mobile-first.webp" alt="Mobile first" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= INNER PAGES (2 moving sliders) ================= */}
      <section className="l-inner section-gap" id="inner-pages">
        <div className="container">
          <div className="sec-title center light reveal">
            <span className="sub-title">Pre-Built Inner Pages</span>
            <h2>
              Build faster with <span>27+</span> Pre-Made inner page layouts
            </h2>
          </div>
        </div>

        <div className="inner-rows">
          <Marquee speed={40}>
            {innerRow1.map((src) => (
              <div className="inner-card" key={src}>
                <img src={src} alt="Inner page" />
              </div>
            ))}
          </Marquee>
          <Marquee speed={40} reverse>
            {innerRow2.map((src) => (
              <div className="inner-card" key={src}>
                <img src={src} alt="Inner page" />
              </div>
            ))}
          </Marquee>
        </div>
      </section>

      {/* ================= KEY FEATURES GRID ================= */}
      <section className="l-key section-gap">
        <div className="container">
          <div className="sec-title center reveal">
            <span className="sub-title">Key Features</span>
            <h2>
              Packed with powerful features for <span>seamless</span> website building
            </h2>
          </div>

          <div className="key-grid">
            {keyFeatures.map((f) => (
              <div className="key-card reveal" key={f.title}>
                <span className="key-icon">
                  <img src={f.icon} alt="" />
                </span>
                <h4>{f.title}</h4>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STORE / MEGAMENU / RTL ================= */}
      <section className="l-store section-gap">
        <div className="container">
          <div className="sec-title center reveal">
            <span className="sub-title">Key Features</span>
            <h2>
              Enhance your store with <span>multilingual</span> and navigation support
            </h2>
          </div>

          <div className="store-grid">
            <div className="store-card reveal">
              <img className="bento-icon" src="/images/woocomerce.svg" alt="" />
              <h3>Create and grow your online store with WooCommerce</h3>
              <div className="store-img">
                <img src="/images/woocommerce.webp" alt="WooCommerce" />
              </div>
            </div>
            <div className="store-card reveal">
              <img className="bento-icon light-icon" src="/images/menu.svg" alt="" />
              <h3>Transform your navigation with custom Mega Menus</h3>
              <div className="store-img">
                <img src="/images/megamenu.webp" alt="Mega menu" />
              </div>
            </div>
            <div className="store-card reveal">
              <img className="bento-icon light-icon" src="/images/globe.svg" alt="" />
              <h3>Fully RTL supported for multilingual websites</h3>
              <div className="store-img">
                <img src="/images/language.webp" alt="Languages" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="l-testi section-gap" id="testimonials">
        <div className="container">
          <div className="sec-title center reveal">
            <span className="sub-title">Client Feedback</span>
            <h2>
              Client testimonials that <span>speak</span> for themselves
            </h2>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="l-faq section-gap">
        <div className="container faq-grid">
          <div className="sec-title reveal">
            <span className="sub-title">Common Questions</span>
            <h2>
              Quick solutions to <span>Frequently</span> asked questions
            </h2>
            <p>Can't find what you are looking for? Our friendly support team is always ready to help.</p>
          </div>
          <div className="reveal">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ---------- Ek demo card ---------- */
function DemoCard({ demo }) {
  const body = (
    <>
      <div className="demo-img">
        {demo.isNew && <span className="demo-badge">New</span>}
        <img src={demo.img} alt={demo.title} loading="lazy" />
        {!demo.soon && (
          <div className="demo-overlay">
            <span className="btn">
              {demo.active ? "Explore Demo" : "Coming Soon"}
            </span>
          </div>
        )}
      </div>
      <h4>{demo.title}</h4>
    </>
  );

  // sirf active card (Home 01) Link hai, baqi sirf dikhane ke liye
  if (demo.active) {
    return (
      <Link to={demo.link} className="demo-card active reveal">
        {body}
      </Link>
    );
  }
  return <div className="demo-card disabled reveal">{body}</div>;
}

/* ---------- Testimonial slider (auto + buttons) ---------- */
function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);

  // screen ke hisaab se kitne cards dikhane hain
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerView(w < 768 ? 1 : w < 1100 ? 2 : 3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = testimonials.length - perView;
  const safeIndex = Math.min(index, maxIndex);

  const next = () => setIndex((i) => (Math.min(i, maxIndex) >= maxIndex ? 0 : i + 1));
  const prev = () => setIndex((i) => (Math.min(i, maxIndex) <= 0 ? maxIndex : Math.min(i, maxIndex) - 1));

  // har 4 second baad khud agla
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  });

  return (
    <div className="testi-slider reveal">
      <div className="testi-viewport">
        <div
          className="testi-track"
          style={{ transform: `translateX(-${safeIndex * (100 / perView)}%)` }}
        >
          {testimonials.map((t) => (
            <div className="testi-slide" style={{ flex: `0 0 ${100 / perView}%` }} key={t.name}>
              <div className="testi-card">
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((s) => <HiStar key={s} />)}
                </div>
                <p>“{t.text}”</p>
                <div className="testi-author">
                  <img src={images.author} alt="" />
                  <div>
                    <h5>{t.name}</h5>
                    <span>Customer</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="testi-nav">
        <button onClick={prev} aria-label="Previous"><HiOutlineArrowLeft /></button>
        <button onClick={next} aria-label="Next"><HiOutlineArrowRight /></button>
      </div>
    </div>
  );
}

export default Landing;
