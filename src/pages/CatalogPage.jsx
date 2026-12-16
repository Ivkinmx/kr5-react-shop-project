import { useState } from 'react';
import RecentlyViewedSection from '../components/RecentlyViewedSection';
import CompareSection from '../components/CompareSection';
function CatalogPage({
  products,
  searchQuery = '',
  onSearchChange,
  onClearSearch,
  compareIds = [],
  recentlyViewedIds = [],
  onClearRecentlyViewed,
  onToggleCompare,
  onClearCompare,
  isLoading,
  error,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const comparedProducts = products.filter((item) =>
  compareIds.includes(item.id)
);
const recentProducts = recentlyViewedIds
  .map((id) => products.find((item) => String(item.id) === String(id)))
  .filter(Boolean);

  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];
  const query = (searchQuery || '').trim().toLowerCase();
  const numericMaxPrice = maxPrice === '' ? Infinity : Number(maxPrice);

  const filtered = products.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      !query ||
      [item.title, item.category, item.description, item.fullDescription]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(query);
    const matchesPrice =
      Number.isNaN(numericMaxPrice) || item.price <= numericMaxPrice;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating-desc') return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  function handleResetAll() {
    onClearSearch?.();
    onSearchChange?.('');
    setSelectedCategory('all');
    setMaxPrice('');
    setSortBy('default');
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
        <span className="breadcrumbs__current">Каталог</span>
      </nav>

      <h1 className="page-title">Каталог товаров</h1>

      {isLoading && <p>Загрузка товаров...</p>}
      {error && <p role="alert">{error}</p>}

      {!isLoading && !error && (
        <div className="catalog-layout">
          <aside className="catalog-filters">
            <h2>Фильтры</h2>
            <form
              className="filters-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <fieldset>
                <legend>Категория</legend>
                <label>
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === 'all'}
                    onChange={() => setSelectedCategory('all')}
                  />{' '}
                  Все товары
                </label>
                {categories.map((cat) => (
                  <label key={cat}>
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                    />{' '}
                    {cat}
                  </label>
                ))}
              </fieldset>

              <fieldset>
                <legend>Цена до (руб.)</legend>
                <input
                  type="number"
                  min="0"
                  placeholder="Например, 5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </fieldset>

              <button
                type="button"
                className="button button--secondary"
                onClick={handleResetAll}
              >
                Сбросить
              </button>
            </form>
          </aside>

          <div className="catalog-products">
            <div className="catalog-toolbar">
              <input
                className="order-form__input"
                type="search"
                placeholder="Поиск по названию или описанию..."
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
              />

              <select
                className="order-form__select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Сортировка: по умолчанию</option>
                <option value="price-asc">Цена: по возрастанию</option>
                <option value="price-desc">Цена: по убыванию</option>
                <option value="rating-desc">По рейтингу</option>
              </select>
            </div>

            {query && (
              <div className="catalog-search-banner">
                <span>
                  Результаты по запросу: <strong>{searchQuery.trim()}</strong> (найдено:{' '}
                  {sorted.length})
                </span>
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => onClearSearch?.()}
                >
                  Сбросить поиск
                </button>
              </div>
            )}

            {sorted.length === 0 ? (
              <p>По выбранным условиям товары не найдены.</p>
            ) : (
              <div className="products-grid" id="catalog-products-grid">
                {sorted.map((item) => {
                  const isFav = favorites.includes(item.id);
                  return (
                    <article className="product-card" key={item.id}>
                      <div className="product-card__image-wrapper">
                        <img
                          className="product-card__image"
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                        />
                        {item.discountPercent > 0 && (
                          <span className="product-card__badge">
                            -{item.discountPercent}%
                          </span>
                        )}
                      </div>

                      <h3 className="product-card__title">{item.title}</h3>
                      <p className="product-card__description">
                        {item.description}
                      </p>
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
                          className="icon-button"
                          disabled={!item.isAvailable}
                          onClick={() => onAddToCart(item)}
                          aria-label="Добавить в корзину"
                        >
                          🛒
                        </button>

                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => onToggleFavorite(item.id)}
                          aria-label="В избранное"
                        >
                          {favorites?.includes(item.id) ? '★' : '☆'}
                        </button>
                      </div>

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
                })}
              </div>
            )}
          </div>
        </div>
      )}
      <CompareSection
  items={comparedProducts}
  onRemoveItem={onToggleCompare}
  onClearAll={onClearCompare}
  onAddToCart={onAddToCart}
  onSelectProduct={onSelectProduct}
/>
<RecentlyViewedSection
  items={recentProducts}
  onSelectProduct={onSelectProduct}
  onClearHistory={onClearRecentlyViewed}
/>
    </section>
  );
}

export default CatalogPage;