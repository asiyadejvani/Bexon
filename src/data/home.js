import images from "./images";

// Home 01 ka saara content

export const homeLinks = [
  { name: "Demos", to: "/" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

export const chooseItems = [
  { title: "Innovative Solutions", text: "We use modern technology and smart strategy to keep your business ahead of the competition." },
  { title: "Award-Winning Expertise", text: "An award-recognized team with a proven record of delivering real results." },
  { title: "Dedicated Support", text: "Round-the-clock availability and fast fixes whenever you need us." },
];

export const brands = ["Monceau", "Coudac", "Flomedia", "Weglot", "Influenza", "TSE", "Nexora"];

export const services = [
  { title: "Business Strategy Development", img: images.service1, text: "Clear plans that turn your vision into measurable growth." },
  { title: "Customer Experience Solutions", img: images.service2, text: "Delight customers at every touchpoint of their journey." },
  { title: "Sustainability and ESG Consulting", img: images.service3, text: "Build a responsible business that lasts for generations." },
  { title: "Training and Development Programs", img: images.service4, text: "Grow your team's skills with focused, practical training." },
];

export const counters = [
  { value: 98, suffix: "%", label: "Projects Completed" },
  { value: 20, suffix: "M", label: "Reach Worldwide" },
  { value: 8.5, suffix: "X", label: "Faster Growth", decimals: 1 },
  { value: 100, suffix: "+", label: "Awards Archived" },
];

export const projects = [
  { title: "Event Management Platform", tag: "Connect", img: images.project1 },
  { title: "Digital Marketing Campaign", tag: "Empower", img: images.project2 },
  { title: "Interactive Learning Platform", tag: "Support", img: images.project3 },
  { title: "Environmental Impact Dashboard", tag: "Business", img: images.project4 },
];

export const homeTestimonials = [
  { name: "Guy Hawkins", role: "Co. Founder", img: images.client1, text: "Bexon's team is professional and full of fresh ideas. Their solutions changed the way we run our business." },
  { name: "Ralph Edwards", role: "Co. Founder", img: images.client2, text: "We keep seeing results month after month. Their proactive support makes them a true partner." },
  { name: "Devon Lane", role: "Co. Founder", img: images.client3, text: "The results went far beyond our expectations. I would recommend Bexon to any growing company." },
];

export const homeFaqs = [
  { q: "What services does Bexon offer?", a: "We offer business strategy, customer experience, ESG consulting, training programs and IT support for companies of every size." },
  { q: "How do I get started?", a: "Just book a free consultation. We learn about your goals and suggest the best plan for your business." },
  { q: "How do you measure project success?", a: "We agree on clear goals at the start and share regular reports so you always see the progress." },
  { q: "How long does a project take?", a: "Most projects take between 4 and 12 weeks depending on the size and scope." },
  { q: "Can I track the progress?", a: "Yes. You get access to a dashboard and weekly updates from your project manager." },
];

export const offices = [
  { city: "Head Office", place: "993 Renner Burg, West Rond, MT 94251", phone: "+1 (009) 544-7818" },
  { city: "Regional Office", place: "Kassel, Germany", phone: "+49 561 123 456" },
  { city: "Regional Office", place: "Pará, Brazil", phone: "+55 91 3222 1100" },
];

export const blogs = [
  { title: "Innovative Solutions for every Business Success.", img: images.blog1 },
  { title: "Harnessing Digital Transform a Roadmap Businesses.", img: images.blog2 },
  { title: "Mastering Change Management Lessons for Businesses.", img: images.blog3 },
];
