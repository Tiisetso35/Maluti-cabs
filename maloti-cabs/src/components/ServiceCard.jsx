function ServiceCard({ index, title, description }) {
  return (
    <article className="service-card">
      <span className="service-card__index">{index}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default ServiceCard
