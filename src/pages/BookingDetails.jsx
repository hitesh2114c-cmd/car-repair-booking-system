import { useState } from 'react'

const demoBooking = {
  id: 1,
  service_name: 'General Service',
  vehicle_number: 'MH 01 AB 1234',
  booking_date: '2026-10-15',
  time_slot: '11:00 AM',
  status: 'pending',
  notes: 'Please inspect the brakes as well.',
}

function BookingDetails() {
  const [booking, setBooking] = useState(demoBooking)
  const [message, setMessage] = useState('')

  function handleCancel() {
    setBooking((currentBooking) => ({
      ...currentBooking,
      status: 'cancelled',
    }))

    setMessage('Booking cancelled successfully.')
  }

  return (
    <main>
      <h1>Booking Details</h1>

      <section>
        <p>
          <strong>Service:</strong> {booking.service_name}
        </p>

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

        <p>
          <strong>Notes:</strong> {booking.notes || 'No notes provided.'}
        </p>

        {booking.status !== 'cancelled' && (
          <button type="button" onClick={handleCancel}>
            Cancel booking
          </button>
        )}
      </section>

      {message && <p>{message}</p>}
    </main>
  )
}

export default BookingDetails