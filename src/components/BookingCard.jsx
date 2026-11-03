function BookingCard({ booking, onViewDetails }) {
  return (
    <article>
      <h3>{booking.service_name}</h3>

      <p>
        <strong>Vehicle:</strong> {booking.vehicle_number}
      </p>

      <p>
        <strong>Date:</strong> {booking.booking_date}
      </p>

      <p>
        <strong>Time:</strong> {booking.time_slot}
      </p>

      <p>
        <strong>Status:</strong> {booking.status}
      </p>

      <button type="button" onClick={() => onViewDetails(booking.id)}>
        View details
      </button>
    </article>
  )
}

export default BookingCard