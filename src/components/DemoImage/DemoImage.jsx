import "./DemoImage.css";

const DemoImage = () => {
  return (
    <section className="demo-section" id="demo">
      <div className="demo-img-wrap">
        <img
          src="https://themewagon.github.io/plutonium/images/placeholder.webp"
          alt="Plutonium Demo"
          className="demo-img"
        />
      </div>
      <p className="demo-caption">Maybe we're bringing brightness too?</p>
    </section>
  );
};

export default DemoImage;                                                                          