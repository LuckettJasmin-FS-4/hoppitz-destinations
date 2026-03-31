import { useState } from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import SectionCard from "./components/SectionCard";
import BookingForm, { type BookingData } from "./components/BookingForm";
import BookingSummary from "./components/BookingSummary";

const destinations = [
  {
    title: "Paris",
    text: "Classic landmarks, cozy cafés, and timeless beauty.",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80",
    alt: "Paris street with classic architecture",
  },
  {
    title: "Machu Picchu",
    text: "Breathtaking mountain views and rich history.",
    image:
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80",
    alt: "Machu Picchu mountain ruins",
  },
  {
    title: "Sydney",
    text: "Harbor views, modern city life, and iconic attractions.",
    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
    alt: "Sydney harbor skyline",
  },
];

const tours = [
  { title: "Snorkeling Adventure", text: "Explore crystal-clear water and colorful sea life.", price: "$299" },
  { title: "Pyramid Discovery Tour", text: "Walk through ancient history with a guided experience.", price: "$399" },
  { title: "Mountain Hiking Expedition", text: "Enjoy scenic trails and unforgettable views.", price: "$349" },
];

export default function App() {
  const [booking, setBooking] = useState<BookingData | null>(null);

  return (
    <div>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <NavBar />
      <main id="main-content">
        <Hero />

        <section className="section">
          <div className="container">
            <h2>Why Travelers Choose Us</h2>
            <p className="section-subtitle">
              A Vite + React + TSX version of the Hoppitz Destinations travel project.
            </p>
            <div className="grid">
              <SectionCard title="Easy Planning" text="Find destinations, compare tours, and reserve your trip with a simple form." />
              <SectionCard title="Curated Tours" text="Choose guided adventures for beaches, cities, and mountain escapes." />
              <SectionCard title="Responsive Design" text="Built with reusable React components and a clean layout for any screen size." />
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <h2>Featured Destinations</h2>
            <div className="grid">
              {destinations.map((item) => (
                <SectionCard
                  key={item.title}
                  title={item.title}
                  text={item.text}
                  image={item.image}
                  alt={item.alt}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>Tours & Adventures</h2>
            <div className="grid">
              {tours.map((tour) => (
                <SectionCard
                  key={tour.title}
                  title={tour.title}
                  text={`${tour.text} Price: ${tour.price}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" id="booking">
          <div className="container booking-layout">
            <div>
              <h2>Book Your Trip</h2>
              <p className="section-subtitle">
                Fill out the form to preview your booking summary.
              </p>
              <BookingForm onSubmit={setBooking} />
            </div>
            <div>
              <BookingSummary booking={booking} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h3>Hoppitz Destinations</h3>
            <p>Adventure, comfort, and unforgettable travel planning in one place.</p>
          </div>
          <div>
            <h3>Contact</h3>
            <p>hello@hoppitzdestinations.com</p>
            <p>(318) 555-0142</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
