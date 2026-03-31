import { useState } from "react";

export type BookingData = {
  fullName: string;
  email: string;
  destination: string;
  travelers: string;
  notes: string;
};

type BookingFormProps = {
  onSubmit: (data: BookingData) => void;
};

const initialState: BookingData = {
  fullName: "",
  email: "",
  destination: "",
  travelers: "1",
  notes: "",
};

export default function BookingForm({ onSubmit }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingData>(initialState);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(formData);
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <label htmlFor="fullName">Full Name</label>
      <input id="fullName" name="fullName" type="text" value={formData.fullName} onChange={handleChange} required />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />

      <label htmlFor="destination">Destination</label>
      <select id="destination" name="destination" value={formData.destination} onChange={handleChange} required>
        <option value="">Choose one</option>
        <option value="Paris">Paris</option>
        <option value="Machu Picchu">Machu Picchu</option>
        <option value="Sydney">Sydney</option>
        <option value="Rome">Rome</option>
        <option value="Rio de Janeiro">Rio de Janeiro</option>
      </select>

      <label htmlFor="travelers">Number of Travelers</label>
      <input id="travelers" name="travelers" type="number" min="1" max="10" value={formData.travelers} onChange={handleChange} required />

      <label htmlFor="notes">Special Notes</label>
      <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} placeholder="Tell us anything important about your trip." />

      <button type="submit" className="btn">Preview Booking</button>
    </form>
  );
}
