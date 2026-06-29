import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <h1 className="hero-title">
        Bringing darkness{" "}
        <span className="gradient-text">straight to the web.</span>
      </h1>
      <p className="hero-desc">
        Plutonium is a Next.js template styled with TailwindCSS. It boasts
        built-in dark-mode support, configured Next-SEO for the best SEO
        optimizations, and clean, organized, easy-to-edit code.
      </p>
      <div className="hero-btns">
        <button className="btn-white">
          <img src="git.svg" alt="" className="btn-icon" />
          GitHub Link
        </button>
        <button className="btn-outline">See a Demo</button>
      </div>
    </section>
  );
};

export default Hero;