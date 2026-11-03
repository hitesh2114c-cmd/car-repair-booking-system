import { useState } from 'react'
import ServiceCard from '../components/ServiceCard'

const services = [
  {
    name: 'General Service',
    description: 'Routine inspection, oil checks, and basic maintenance.',
    price: 1499,
  },
  {
    name: 'Oil Change',
    description: 'Engine oil and filter replacement.',
    price: 999,
  },
  {
    name: 'Brake Repair',
    description: 'Brake inspection and repair service.',
    price: 1999,
  },
]

function BookService() {
  const [selectedService, setSelectedService] = useState('')
  const [formData, setFormData] = useState({
    vehicleNumber: '',
    bookingDate: '',
    timeSlot: '',
    notes: '',
  })
  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    setMessage('Your booking is ready to be saved.')
  }

  return (
    <main>
      <h1>Book a Car Service</h1>

      <section>
        <h2>Choose a service</h2>

        {services.map((service) => (
          <ServiceCard
            key={service.name}
            service={service}
            onSelect={setSelectedService}
          />
        ))}
      </section>

      {selectedService && (
        <section>
          <h2>Booking for: {selectedService}</h2>

          <form onSubmit={handleSubmit}>
            <label>
              Vehicle number
              <input
                type="text"
                name="vehicleNumber"
                value={formData.vehicleNumber}
                onChange={handleChange}
                placeholder="MH 01 AB 1234"
                required
              />
            </label>

            <label>
              Preferred date
              <input
                type="date"
                name="bookingDate"
                value={formData.bookingDate}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Preferred time
              <select
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleChange}
                required
              >
                <option value="">Select a time</option>
                <option value="09:00 AM">09:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
              </select>
            </label>

            <label>
              Notes
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Describe the issue, if any"
              />
            </label>

            <button type="submit">Confirm booking</button>
          </form>
        </section>
      )}

      {message && <p>{message}</p>}
    </main>
  )
}

export default BookService