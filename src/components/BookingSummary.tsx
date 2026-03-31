import type { BookingData } from "./BookingForm";

type BookingSummaryProps = {
  booking: BookingData | null;
};

export default function BookingSummary({ booking }: BookingSummaryProps) {
  return (
    <section className="summary-card" aria-live="polite">
      <h2>Booking Summary</h2>
      {!booking ? (
        <p>Your booking summary will appear here after you submit the form.</p>
      ) : (
        <div>
          <p><strong>Name:</strong> {booking.fullName}</p>
          <p><strong>Email:</strong> {booking.email}</p>
          <p><strong>Destination:</strong> {booking.destination}</p>
          <p><strong>Travelers:</strong> {booking.travelers}</p>
          <p><strong>Notes:</strong> {booking.notes || "None"}</p>
        </div>
      )}
    </section>
  );
}
