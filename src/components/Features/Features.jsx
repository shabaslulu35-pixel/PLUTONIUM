import "./Features.css";

const features = [
  {
    title: "Next.js 11",
    titleColor: "#a855f7",
    image: "imgi_2_placeholder-2.webp",
    points: [
      { label: "Conformance", desc: "A system that provides carefully crafted solutions to support optimal UX." },
      { label: "Improved Performance", desc: "Further optimizations to improve cold startup time so you can start coding faster." },
      { label: "next/script updates", desc: "" },
      { label: "next/image updates", desc: "" },
    ],
    code: null,
  },
  {
    title: "TailwindCSS JIT",
    titleColor: "#a855f7",
    image: "imgi_3_placeholder-3.webp",
    points: [
      { label: "Just-in-Time Mode", desc: "A faster, more powerful, on-demand engine for Tailwind CSS v2.1+." },
      { label: "Lightning fast build times", desc: "" },
      { label: "Identical CSS in development and production", desc: "" },
      { label: "Better browser performance in development", desc: "" },
    ],
    code: "`mode: 'jit'`",
  },
  {
    title: "Dark Mode",
    titleColor: "#f472b6",
    image: "imgi_4_placeholder-4.webp",
    points: [
      { label: "next-themes", desc: "An abstraction for themes in your Next.js app." },
      { label: "System settings", desc: "Uses system settings to activate dark mode/light mode." },
      { label: "No flash", desc: "No flash on switching themes or load in both SSG and SSR." },
    ],
    code: "`useTheme` hook",
  },
  {
    title: "Next-SEO",
    titleColor: "#f472b6",
    image: "imgi_5_placeholder-5.webp",
    points: [
      { label: "next-seo", desc: "A plugin that makes managing your SEO easier in Next.js projects." },
      { label: "Renders to head", desc: "All props passed into next-seo will render tags into the <head>." },
      { label: "Bare minimum", desc: "Next-SEO should at least have access to a description & a title." },
    ],
    code: null,
  },
];

const FeatureCard = ({ feature }) => {
  return (
    <div className="feature-card">
      <h2 style={{ color: feature.titleColor }}>{feature.title}</h2>

      <div className="feature-img-wrap">
        <img src={feature.image} alt={feature.title} className="feature-img" />
      </div>

      <ul className="feature-points">
        {feature.points.map((p, j) => (
          <li key={j}>
            <strong>{p.label}</strong>
            {p.desc ? `: ${p.desc}` : ""}
          </li>
        ))}
      </ul>
      {feature.code && <code className="feature-code">{feature.code}</code>}
    </div>
  );
};

const Features = () => {
  return (
    <section className="features" id="features">
      <div className="features-grid">
        {features.map((f, i) => (
          <FeatureCard key={i} feature={f} />
        ))}
      </div>
    </section>
  );
};

export default Features;