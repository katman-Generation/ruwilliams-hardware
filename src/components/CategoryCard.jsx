
function CategoryCard({ category }) {
  return (
    <article className="category-card">
      <div className="category-image">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
        />
      </div>

      <div className="category-info">
        <h3>{category.name}</h3>
        <p>{category.description}</p>
      </div>
    </article>
  );
}

export default CategoryCard;