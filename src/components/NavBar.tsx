export default function NavBar() {
  return (
    <header className="site-header">
      <div className="container nav">
        <div className="logo">
          Hoppitz <span>Destinations</span>
        </div>
        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            <li><a href="#top">Home</a></li>
            <li><a href="#main-content">About</a></li>
            <li><a href="#booking">Book Now</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
