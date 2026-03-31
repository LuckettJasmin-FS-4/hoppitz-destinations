export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <span className="badge">Dream. Explore. Discover.</span>
          <h1>Travel farther with Hoppitz Destinations.</h1>
          <p>
            Plan unforgettable trips with handpicked destinations, guided tours,
            and a modern React booking experience.
          </p>
          <div className="button-row">
            <a className="btn" href="#booking">Book Your Trip</a>
            <a className="btn secondary" href="#main-content">Learn More</a>
          </div>
        </div>

        <div className="hero-card">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
            alt="Ocean waves at a tropical destination"
          />
        </div>
      </div>
    </section>
  );
}
