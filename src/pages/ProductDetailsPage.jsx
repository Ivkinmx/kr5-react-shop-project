import RecentlyViewedSection from '../components/RecentlyViewedSection';

function ProductDetailsPage({
  product,
  allProducts = [],
  favorites = [],
  compareIds = [],
  recentlyViewedIds = [],
  onClearRecentlyViewed,
  onToggleCompare,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}) {
  if (!product) {
    return (
      <section className="section">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <a
            className="breadcrumbs__link"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            Главная
          </a>
          <span className="breadcrumbs__current">Товар не найден</span>
        </nav>

        <h1 className="page-title">Товар не выбран или не найден</h1>
        <p style={{ marginBottom: '16px' }}>
          Вернитесь в каталог, чтобы выбрать комплектующие или периферию.
        </p>
        <button
          type="button"
          className="button button--primary"
          onClick={() => onNavigate('catalog')}
        >
          Перейти в каталог
        </button>
      </section>
    );
  }

  const isFav = favorites.includes(product.id);
  const hasDiscount = Number(product.discountPercent) > 0;
  const oldPrice = hasDiscount
    ? Math.round(product.price / (1 - product.discountPercent / 100))
    : null;

  const relatedProducts = allProducts
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 3);

  const recentProducts = recentlyViewedIds
    .map((id) => allProducts.find((item) => String(item.id) === String(id)))
    .filter((item) => item && String(item.id) !== String(product.id));
  if (!product) {
    return (
      <section className="section">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <a
            className="breadcrumbs__link"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            Главная
          </a>
          <span className="breadcrumbs__current">Товар не найден</span>
        </nav>

        <h1 className="page-title">Товар не выбран или не найден</h1>
        <p style={{ marginBottom: '16px' }}>
          Вернитесь в каталог, чтобы выбрать комплектующие или периферию.
        </p>
        <button
          type="button"
          className="button button--primary"
          onClick={() => onNavigate('catalog')}
        >
          Перейти в каталог
        </button>
      </section>
    );
  }

  return (
    <section className="section">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a
          className="breadcrumbs__link"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          Главная
        </a>
        <a
          className="breadcrumbs__link"
          href="#catalog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('catalog');
          }}
        >
          Каталог
        </a>
        <span className="breadcrumbs__current">{product.title}</span>
      </nav>

      <div className="product-details">
        <div className="product-details__media">
          <div className="product-card__image-wrapper">
            <img
              className="product-card__image"
              src={product.image}
              alt={product.title}
            />
            {hasDiscount && (
              <span className="product-card__badge">-{product.discountPercent}%</span>
            )}
          </div>
        </div>

        <div className="product-details__info">
          <div className="product-details__meta">
            {product.category && (
              <span className="product-details__tag">{product.category}</span>
            )}
            {product.rating !== undefined && (
              <span className="product-details__rating">★ {product.rating}</span>
            )}
            <span
              className={`product-details__stock ${
                product.isAvailable
                  ? 'product-details__stock--in'
                  : 'product-details__stock--out'
              }`}
            >
              {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            </span>
          </div>

          <h1 className="page-title product-details__title">{product.title}</h1>

<p className="product-details__description">
  {product.fullDescription ||
    product.description ||
    'Подробное описание товара скоро появится.'}
</p>

{Array.isArray(product.specs) && product.specs.length > 0 && (
  <div className="product-details__specs">
    <h2 className="product-details__specs-title">Характеристики</h2>
    <dl className="specs-list">
      {product.specs.map((spec) => (
        <div className="specs-list__row" key={spec.label}>
          <dt className="specs-list__label">{spec.label}</dt>
          <dd className="specs-list__value">{spec.value}</dd>
        </div>
      ))}
    </dl>
  </div>
)}

          <div className="product-details__actions">
            <button
              type="button"
              className="button button--primary"
              disabled={!product.isAvailable}
              onClick={() => onAddToCart(product)}
            >
              {product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии'}
            </button>

            <button
              type="button"
              className="button button--secondary"
              onClick={() => onToggleFavorite(product.id)}
              aria-pressed={isFav}
            >
              {isFav ? '★ В избранном' : '☆ В избранное'}
            </button>

            <button
              type="button"
              className="button button--secondary"
              onClick={() => onNavigate('catalog')}
            >
              Назад в каталог
            </button>
          </div>
        </div>
      </div>
          <div className="product-details__actions"></div>
      {relatedProducts.length > 0 && (
        <div className="section" style={{ marginTop: '36px' }}>
          <h2 className="section__title">Похожие товары из категории</h2>
          <div className="products-grid">
            {relatedProducts.map((item) => (
              <article className="product-card" key={item.id}>
                <div className="product-card__image-wrapper">
                  <img
                    className="product-card__image"
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />
                  {item.discountPercent > 0 && (
                    <span className="product-card__badge">-{item.discountPercent}%</span>
                  )}
                </div>
                <h3 className="product-card__title">{item.title}</h3>
                <p className="product-card__price">
                  {item.price.toLocaleString('ru-RU')} руб.
                </p>
                <div className="product-card__actions">
                  <button
                    type="button"
                    className="button button--primary"
                    onClick={() => onSelectProduct(item.id)}
                  >
                    Подробнее
                  </button>
                  <button
                    type="button"
                    className="button button--secondary"
                    disabled={!item.isAvailable}
                    onClick={() => onAddToCart(item)}
                  >
                    В корзину
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
      <RecentlyViewedSection
  items={recentProducts}
  onSelectProduct={onSelectProduct}
  onClearHistory={onClearRecentlyViewed}
/>
    </section>
  );
}

export default ProductDetailsPage;