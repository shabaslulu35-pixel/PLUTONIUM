import "./Sponsors.css";

const Sponsors = () => {
  return (
    <section className="sponsors">
      <h2 className="sponsors-title">
        Sponsored by forward-thinking companies.
      </h2>
      <p className="sponsors-note">
        <strong>Note:</strong> we have removed any fake sponsors from Plutonium.
        The following are random SVG logo samples.
      </p>
      <div className="sponsors-grid">
        {[1, 2, 3, 4].map((i) => (
          <div className="sponsor-logo" key={i}>
            <img src="nd.svg" alt="sponsor" className="sponsor-img" />
          </div>
        ))}
      </div>

      <h2 className="supporting-title">
        Supporting the{" "}
        <span style={{ color: "#f472b6" }}>finest</span> and{" "}
        <span style={{ color: "#a855f7" }}>richest</span> features.
      </h2>
      <p className="supporting-desc">
        We're introducing a new wave of template designs that sky-rocket the
        interaction between users and <strong>your</strong> app.
      </p>
    </section>
  );
};

export default Sponsors;