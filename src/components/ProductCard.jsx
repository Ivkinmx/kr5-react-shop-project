function ProductCard({ product }) {
  const formattedPrice = `${product.price.toLocaleString('ru-RU')} руб.`;

  return (
    <article className="product-card">
      <div className="product-card__image-wrapper">
        <img
          className="product-card__image"
          src={product.image}
          alt={product.title}
        />
        {product.discountPercent > 0 && (
          <span className="product-card__badge">-{product.discountPercent}%</span>
        )}
      </div>

      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__price">{formattedPrice}</p>
      <p className="product-card__status">
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>

      <button
        className="product-card__button"
        type="button"
        disabled={!product.isAvailable}
      >
        {product.isAvailable ? 'В корзину' : 'Недоступно'}
      </button>
      <button
  type="button"
  className={`button button--secondary product-card__compare-btn ${
    compareIds.includes(item.id) ? 'is-active' : ''
  }`}
  onClick={() => onToggleCompare?.(item.id)}
  aria-pressed={compareIds.includes(item.id)}
>
  {compareIds.includes(item.id) ? '✓ В сравнении' : '+ Сравнить'}
</button>
    </article>
  );
}

export default ProductCard;