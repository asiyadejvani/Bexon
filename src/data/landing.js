// Landing page ka saara content (text, cards) yahan hai
// Component sirf .map() karke dikhata hai

export const landingLinks = [
  { name: "Demos", href: "#demos" },
  { name: "Inner Pages", href: "#inner-pages" },
  { name: "Features", href: "#features" },
  { name: "Testimonials", href: "#testimonials" },
];

export const heroFeatures = [
  { icon: "/images/service-icon1.svg", title: "Fast load performance" },
  { icon: "/images/service-icon2.svg", title: "Fresh & clean design" },
  { icon: "/images/service-icon3.svg", title: "Quick & friendly support" },
  { icon: "/images/service-icon4.svg", title: "RTL Language Support" },
];

export const marqueeWords = [
  "Founders and Vision",
  "Growth and Impact",
  "Team and Values",
  "Innovation and Future",
  "Success and Impact",
];

// active: true wala card hi click hoga (Home 01)
export const demos = [
  { title: "Homepage 01", img: "/images/home-1.webp", active: true, link: "/home" },
  { title: "Homepage 02", img: "/images/home-2.webp" },
  { title: "Homepage 03", img: "/images/home-3.webp" },
  { title: "Homepage 04", img: "/images/home-4.webp" },
  { title: "Homepage 05", img: "/images/home-5.webp" },
  { title: "Homepage 06", img: "/images/home-6.webp" },
  { title: "Homepage 07", img: "/images/home-7.webp" },
  { title: "Homepage 08", img: "/images/home-8.webp", isNew: true },
  { title: "Homepage 09", img: "/images/home-9.webp", isNew: true },
  { title: "Homepage 10", img: "/images/home-10.webp", isNew: true },
  { title: "Homepage 11", img: "/images/home-11.webp", isNew: true },
  { title: "RTL - Demo", img: "/images/home-1-rtl.webp", isNew: true },
  { title: "Homepage 12", img: "/images/comming-soon.webp", soon: true },
  { title: "Homepage 13", img: "/images/comming-soon.webp", soon: true },
  { title: "Homepage 14", img: "/images/comming-soon.webp", soon: true },
];

export const innerRow1 = [1, 2, 3, 4, 5, 6, 7].map((n) => `/images/inner-${n}.webp`);
export const innerRow2 = [8, 9, 10, 11, 12, 13, 14].map((n) => `/images/inner-${n}.webp`);

export const keyFeatures = [
  { icon: "/images/feature-icon1.svg", title: "Friendly support", text: "Theme Junction makes sure customers are happy and get help when they need it." },
  { icon: "/images/feature-icon2.svg", title: "Lifetime updates", text: "Buy once and keep getting free theme updates for life." },
  { icon: "/images/feature-icon3.svg", title: "Colors board", text: "Change the color palette, including gradients, in a few clicks." },
  { icon: "/images/feature-icon4.svg", title: "Template customize", text: "Every element is easy to customize to match your brand." },
  { icon: "/images/feature-icon5.svg", title: "SEO friendly", text: "Clean markup that search engines can fully read and rank." },
  { icon: "/images/feature-icon6.svg", title: "Font management", text: "Google Webfont, Typekit, Dafont and Myfont support." },
  { icon: "/images/feature-icon7.svg", title: "Browsers support", text: "Works smoothly across all major modern browsers." },
  { icon: "/images/feature-icon8.svg", title: "Fast performance", text: "Built with clean code and best practices for speed." },
];

export const testimonials = [
  { name: "Marvin McKinney", text: "Great design and super clean code. Support replied within hours and fixed my issue right away." },
  { name: "Flawlessmedianl", text: "One of the best corporate templates I have used. Every page looks professional out of the box." },
  { name: "Developeromar01", text: "Well organized files and easy to customize. The animations feel smooth and modern." },
  { name: "Kniiakweiaddo1", text: "Beautiful layouts with lots of options. My client loved the final website." },
  { name: "Kingprime", text: "Responsive on every device I tested. Very happy with the quality and documentation." },
  { name: "Aartirawat7", text: "Excellent support team and a really flexible template. Highly recommended." },
];

export const faqs = [
  { q: "What is included with my purchase?", a: "You get all HTML files, CSS, JavaScript, images used in the demo and full documentation to get started quickly." },
  { q: "Are there any recurring fees?", a: "No. You pay once and get lifetime access along with free future updates." },
  { q: "Do I need any premium plugin?", a: "No premium plugin is required. Everything you need is already included in the package." },
  { q: "What kind of support do you offer?", a: "Our team helps with installation, bugs and questions about the template through the support forum." },
  { q: "Do you provide customization?", a: "Customization is not part of standard support, but you can contact us for a custom quote." },
];
