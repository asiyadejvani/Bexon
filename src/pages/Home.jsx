import { useRef } from "react";
import { useOutletContext } from "react-router-dom";
import { HiStar, HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";
import { FaFacebookF, FaInstagram, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { GoArrowUpRight, GoArrowDown } from "react-icons/go";
import { RiLightbulbFlashLine, RiAwardLine, RiCustomerService2Line } from "react-icons/ri";
import { BsQuote, BsCalendar3 } from "react-icons/bs";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "../lib/gsap";
import useReveal from "../hooks/useReveal";
import Header from "../components/Header";
import ArrowBtn from "../components/ArrowBtn";
import Marquee from "../components/Marquee";
import Accordion from "../components/Accordion";
import Img from "../components/Img";
import images from "../data/images";
import {
  homeLinks,
  chooseItems,
  brands,
  services,
  counters,
  projects,
  homeTestimonials,
  homeFaqs,
  offices,
  blogs,
} from "../data/home";
import "./Home.css";

const chooseIcons = [<RiLightbulbFlashLine />, <RiAwardLine />, <RiCustomerService2Line />];

function Home() {
  const page = useRef(null);
  const { loading } = useOutletContext();
  const startDelay = useRef(loading ? 2.8 : 0.2);
  useReveal(page);

  useGSAP(
    () => {
      // ---- hero ----
      const split = new SplitText(".h-hero-title", { type: "words" });
      gsap
        .timeline({ delay: startDelay.current })
        .from(".h-hero .sub-title", { y: 20, opacity: 0, duration: 0.5 })
        .from(split.words, { y: 60, opacity: 0, stagger: 0.06, duration: 0.8, ease: "power3.out" }, "-=0.2")
        .from(".h-hero-text, .h-hero-actions", { y: 30, opacity: 0, stagger: 0.15, duration: 0.6 }, "-=0.4")
        .from(".h-hero-img", { scale: 1.15, opacity: 0, duration: 1.2, ease: "power3.out" }, "-=0.9")
        .from(".h-hero-stat", { x: 50, opacity: 0, duration: 0.6 }, "-=0.5");

      // ---- counters: 0 se value tak gintay hain ----
      gsap.utils.toArray(".count-num").forEach((el) => {
        const end = parseFloat(el.dataset.value);
        const decimals = parseInt(el.dataset.decimals || "0");
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = obj.v.toFixed(decimals)),
        });
      });

      // ---- about image halka parallax ----
      gsap.to(".about-img-2", {
        y: -60,
        scrollTrigger: { trigger: ".h-about", start: "top bottom", end: "bottom top", scrub: true },
      });

      // ---- CTA background zoom ----
      gsap.fromTo(
        ".h-cta-bg",
        { scale: 1.2 },
        { scale: 1, scrollTrigger: { trigger: ".h-cta", start: "top bottom", end: "bottom top", scrub: true } }
      );

      ScrollTrigger.refresh();
      return () => split.revert();
    },
    { scope: page }
  );

  return (
    <div ref={page} className="home-page">
      {/* ================= TOP BAR + HEADER ================= */}
      <div className="h-topbar">
        <div className="container topbar-inner">
          <div className="topbar-info">
            <a href="tel:+10095447818"><HiOutlinePhone /> +1 (009) 544-7818</a>
            <a href="mailto:info@bexon.com"><HiOutlineMail /> info@bexon.com</a>
            <span><HiOutlineLocationMarker /> 993 Renner Burg, West Rond, MT 94251</span>
          </div>
          <div className="socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="h-header-wrap">
        <div className="container">
          <Header links={homeLinks} btnText="Let's Talk" btnHref="#contact" className="header-home" />
        </div>
      </div>

      {/* ================= HERO ================= */}
      <section className="h-hero">
        <div className="container h-hero-grid">
          <div className="h-hero-left">
            <span className="sub-title">Recognized for Excellence</span>
            <h1 className="h-hero-title">
              Driving Excellence Through Evolution and <span>Trust.</span>
            </h1>
            <p className="h-hero-text">
              We help ambitious companies grow faster with modern business solutions,
              smart strategy and a team that cares about your success.
            </p>
            <div className="h-hero-actions">
              <ArrowBtn href="#about">Learn More</ArrowBtn>
              <a href="#about" className="scroll-down">
                <span><GoArrowDown /></span> Scroll Down
              </a>
            </div>
          </div>

          <div className="h-hero-right">
            <div className="h-hero-img">
              <Img src={images.homeHero} alt="Business leader" seed="hero" />
            </div>
            <div className="h-hero-stat">
              <div className="avatars">
                <Img src={images.client1} alt="" seed="c1" />
                <Img src={images.client2} alt="" seed="c2" />
                <Img src={images.client3} alt="" seed="c3" />
              </div>
              <h3>30K</h3>
              <p>Happy customers we have world-wide.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CHOOSE US ================= */}
      <section className="h-choose section-gap" id="choose">
        <div className="container">
          <div className="sec-title center reveal">
            <span className="sub-title">Choose the Best</span>
            <h2>
              Empowering Business with <span>Expertise.</span>
            </h2>
          </div>
          <div className="choose-grid">
            {chooseItems.map((c, i) => (
              <div className="choose-card reveal" key={c.title}>
                <span className="choose-icon">{chooseIcons[i]}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>

          <div className="brands reveal">
            <p className="brands-title">
              Join Over <span>1000+</span> Companies with Bexon Here
            </p>
            <Marquee speed={20}>
              {brands.map((b) => (
                <span className="brand" key={b}>{b}</span>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="h-about section-gap" id="about">
        <div className="container about-grid">
          <div className="about-images reveal">
            <Img className="about-img-1" src={images.about1} alt="Team meeting" seed="about1" />
            <Img className="about-img-2" src={images.about2} alt="Team" seed="about2" />
            <div className="exp-box">
              <h3>13+</h3>
              <p>Decades of Experience, Endless Innovation.</p>
            </div>
          </div>

          <div className="about-content">
            <div className="sec-title reveal">
              <span className="sub-title">Get to Know Us</span>
              <h2>
                Empowering Businesses with Innovation, Expertise, and <span>Success.</span>
              </h2>
              <p>
                For more than a decade we have helped companies plan smarter, serve
                customers better and grow with confidence.
              </p>
            </div>
            <div className="about-quote reveal">
              <div className="stars">
                {[1, 2, 3, 4, 5].map((s) => <HiStar key={s} />)}
              </div>
              <p>
                “We believe in building lasting relationships with our clients by
                delivering real value on every project.”
              </p>
              <h5>Esther Howard <span>/ Co. Founder</span></h5>
            </div>
            <div className="reveal">
              <ArrowBtn href="#services">Learn More</ArrowBtn>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="h-services section-gap" id="services">
        <div className="container">
          <div className="sec-title center light reveal">
            <span className="sub-title">Our Solutions</span>
            <h2>
              Solutions to Transform Your <span>Business.</span>
            </h2>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <div className="service-card reveal" key={s.title}>
                <div className="service-img">
                  <Img src={s.img} alt={s.title} seed={`service${i}`} />
                  <span className="service-num">0{i + 1}</span>
                </div>
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href="#contact" className="link-more">
                    Learn More <GoArrowUpRight />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* counters */}
          <div className="counter-grid">
            {counters.map((c) => (
              <div className="counter reveal" key={c.label}>
                <h3>
                  <span className="count-num" data-value={c.value} data-decimals={c.decimals || 0}>
                    0
                  </span>
                  <span className="count-suffix">{c.suffix}</span>
                </h3>
                <p>{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="h-projects section-gap" id="projects">
        <div className="container">
          <div className="projects-head reveal">
            <div className="sec-title">
              <span className="sub-title">Proud Projects</span>
              <h2>
                Breaking Boundaries, Building <span>Dreams.</span>
              </h2>
            </div>
            <ArrowBtn href="#contact">More Projects</ArrowBtn>
          </div>

          <div className="project-grid">
            {projects.map((p, i) => (
              <div className="project-card reveal" key={p.title}>
                <Img src={p.img} alt={p.title} seed={`project${i}`} />
                <div className="project-info">
                  <span className="project-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <span className="project-arrow"><GoArrowUpRight /></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="h-testi section-gap">
        <div className="container">
          <div className="sec-title center reveal">
            <span className="sub-title">Clients Feedback</span>
            <h2>
              Success Stories Fuel our <span>Innovation.</span>
            </h2>
          </div>
          <div className="h-testi-grid">
            {homeTestimonials.map((t, i) => (
              <div className="h-testi-card reveal" key={t.name}>
                <BsQuote className="quote-icon" />
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((s) => <HiStar key={s} />)}
                </div>
                <p>{t.text}</p>
                <div className="h-testi-author">
                  <Img src={t.img} alt={t.name} seed={`client${i}`} />
                  <div>
                    <h5>{t.name}</h5>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="h-faq section-gap">
        <div className="container faq-wrap">
          <div className="faq-img reveal">
            <Img src={images.faq} alt="Support" seed="faq" />
            <div className="faq-call">
              <span><HiOutlinePhone /></span>
              <div>
                <p>Need help? Call us</p>
                <a href="tel:18884521505">1-888-452-1505</a>
              </div>
            </div>
          </div>
          <div>
            <div className="sec-title reveal">
              <span className="sub-title">Need Help? Start Here...</span>
              <h2>
                Frequently Asked <span>Questions.</span>
              </h2>
            </div>
            <div className="reveal">
              <Accordion items={homeFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="h-contact section-gap" id="contact">
        <div className="container contact-grid">
          <div>
            <div className="sec-title light reveal">
              <span className="sub-title">Get in Touch</span>
              <h2>
                Drop Us a <span>Line.</span>
              </h2>
            </div>
            <div className="office-list">
              {offices.map((o) => (
                <div className="office reveal" key={o.place}>
                  <h4>{o.city}</h4>
                  <p>{o.place}</p>
                  <p>{o.phone} · support@bexon.com</p>
                </div>
              ))}
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={(e) => { e.preventDefault(); alert("Thank you! We will contact you soon."); e.target.reset(); }}>
            <div className="form-row">
              <input type="text" placeholder="Full Name *" required />
              <input type="email" placeholder="Email Address *" required />
            </div>
            <div className="form-row">
              <input type="tel" placeholder="Phone Number" />
              <select defaultValue="">
                <option value="" disabled>Choose a Service</option>
                <option>Business Strategy</option>
                <option>Customer Experience</option>
                <option>Sustainability and ESG</option>
                <option>Training and Development</option>
                <option>IT Support & Maintenance</option>
                <option>Marketing Strategy</option>
              </select>
            </div>
            <textarea rows="5" placeholder="Message"></textarea>
            <button type="submit" className="btn">
              <span>Send Message</span>
              <span className="btn-icon"><GoArrowUpRight /><GoArrowUpRight /></span>
            </button>
          </form>
        </div>
      </section>

      {/* ================= BLOG ================= */}
      <section className="h-blog section-gap" id="blog">
        <div className="container">
          <div className="sec-title center reveal">
            <span className="sub-title">Insights & Ideas</span>
            <h2>
              The Ultimate <span>Resource.</span>
            </h2>
          </div>
          <div className="blog-grid">
            {blogs.map((b, i) => (
              <article className="blog-card reveal" key={b.title}>
                <div className="blog-img">
                  <Img src={b.img} alt={b.title} seed={`blog${i}`} />
                  <span className="blog-date"><b>28</b> Feb</span>
                </div>
                <div className="blog-body">
                  <div className="blog-meta">
                    <span className="blog-tag">Business</span>
                    <span><BsCalendar3 /> By Ellinien Loma</span>
                  </div>
                  <h3>{b.title}</h3>
                  <a href="#blog" className="link-more">
                    Read More <GoArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="h-cta">
        <div className="h-cta-box">
          <div className="h-cta-bg" style={{ backgroundImage: `url(${images.cta})` }}></div>
          <div className="h-cta-content reveal">
            <h2>Let's Build Future Together.</h2>
            <ArrowBtn href="#contact" variant="btn-white">Get Started Now</ArrowBtn>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="h-footer">
        <div className="container">
          <div className="h-footer-grid">
            <div className="f-col f-about">
              <img src={images.logo} alt="Bexon" className="f-logo" />
              <p>
                We create personalized customer journeys that help businesses
                grow, connect and succeed.
              </p>
              <div className="socials">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
                <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
              </div>
            </div>

            <div className="f-col">
              <h4>Services</h4>
              <ul>
                {["Customer Experience", "Training Programs", "Business Strategy", "ESG Consulting", "Development Hub"].map((s) => (
                  <li key={s}><a href="#services">{s}</a></li>
                ))}
              </ul>
            </div>

            <div className="f-col">
              <h4>Resources</h4>
              <ul>
                {["Contact us", "Team Member", "Recognitions", "Careers", "News"].map((s) => (
                  <li key={s}><a href="#contact">{s}</a></li>
                ))}
              </ul>
            </div>

            <div className="f-col">
              <h4>Subscribe to Our Newsletter.</h4>
              <form className="newsletter" onSubmit={(e) => { e.preventDefault(); e.target.reset(); }}>
                <input type="email" placeholder="Enter email" required />
                <button type="submit" aria-label="Subscribe"><GoArrowUpRight /></button>
              </form>
              <div className="f-contact">
                <a href="tel:+10095447818"><HiOutlinePhone /> +1 (009) 544-7818</a>
                <a href="mailto:info@bexon.com"><HiOutlineMail /> info@bexon.com</a>
              </div>
            </div>
          </div>

          <div className="h-copyright">
            <p>© 2026 Bexon. All rights reserved.</p>
            <div>
              <a href="#top">Terms & Condition</a>
              <a href="#top">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
