import { useState } from 'react'
import BookingCard from '../components/BookingCard'

const demoBookings = [
  {
    id: 1,
    service_name: 'General Service',
    vehicle_number: 'MH 01 AB 1234',
    booking_date: '2026-10-15',
    time_slot: '11:00 AM',
    status: 'pending',
  },
  {
    id: 2,
    service_name: 'Oil Change',
    vehicle_number: 'MH 01 AB 1234',
    booking_date: '2026-10-22',
    time_slot: '02:00 PM',
    status: 'confirmed',
  },
]

function MyBookings() {
  const [selectedBookingId, setSelectedBookingId] = useState(null)

  return (
    <main>
      <h1>My Bookings</h1>

      {demoBookings.length === 0 ? (
        <p>You do not have any bookings yet.</p>
      ) : (
        <section>
          {demoBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onViewDetails={setSelectedBookingId}
            />
          ))}
        </section>
      )}

      {selectedBookingId && (
        <p>Selected booking ID: {selectedBookingId}</p>
      )}
    </main>
  )
}

export default MyBookings