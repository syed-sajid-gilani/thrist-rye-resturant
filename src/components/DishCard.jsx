export default function DishCard({ dish }) {
  return (
    <article className="dish-card">
      {dish.signature && <span className="plate-tag">Chef's Pick</span>}
      <h3>{dish.name}</h3>
      <span className="dish-price">${dish.price}</span>
      <p>{dish.description}</p>
      {dish.tags?.length > 0 && (
        <div className="dish-tags">
          {dish.tags.map((t) => <span key={t}>{t}</span>)}
        </div>
      )}
    </article>
  )
}
