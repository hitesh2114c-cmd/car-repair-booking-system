function ServiceCard({ service, onSelect }) {
  return (
    <article>
      <h3>{service.name}</h3>

      <p>{service.description}</p>

      <p>
        <strong>Estimated price:</strong> ₹{service.price}
      </p>

      <button type="button" onClick={() => onSelect(service.name)}>
        Book this service
      </button>
    </article>
  )
}

export default ServiceCard