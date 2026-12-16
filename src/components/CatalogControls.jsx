function CatalogControls({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  categories,
  totalCount,
  filteredCount,
}) {
  return (
    <section className="catalog-controls" aria-label="Поиск, фильтрация и сортировка">
      <div className="catalog-controls__row">
        <label className="catalog-controls__field">
          <span>Поиск по названию</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Например, CyberPulse или RTX..."
          />
        </label>

        <label className="catalog-controls__field">
          <span>Категория</span>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="all">Все категории</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="catalog-controls__field">
          <span>Сортировка</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Цена: по возрастанию</option>
            <option value="price-desc">Цена: по убыванию</option>
            <option value="rating-desc">Сначала с высоким рейтингом</option>
          </select>
        </label>
      </div>

      <p className="catalog-controls__counter">
        Показано товаров: <strong>{filteredCount}</strong> из <strong>{totalCount}</strong>
      </p>
    </section>
  );
}

export default CatalogControls;