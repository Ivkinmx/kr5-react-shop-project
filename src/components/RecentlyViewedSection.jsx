function RecentlyViewedSection({
  items = [],
  onSelectProduct,
  onClearHistory,
}) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section
      className="section recently-viewed"
      aria-label="Недавно просмотренные товары"
    >
      <div className="section__header">
        <div>
          <h2 className="section__title">Недавно просмотренные</h2>
          <p className="section__subtitle">
            Товары, которые вы открывали последними.
          </p>
        </div>

        {onClearHistory && (
          <button
            type="button"
            className="button button--secondary"
            onClick={onClearHistory}
          >
            Очистить историю
          </button>
        )}
      </div>

      <div className="recently-viewed__grid">
        {items.map((item) => (
          <article
            key={item.id}
            className="recently-viewed-card"
            onClick={() => onSelectProduct?.(item.id)}
          >
            <img
              src={item.image}
              alt={item.title}
              className="recently-viewed-card__img"
            />
            <div className="recently-viewed-card__body">
              <h3 className="recently-viewed-card__title">{item.title}</h3>
              <p className="recently-viewed-card__price">
                {Number(item.price).toLocaleString('ru-RU')} руб.
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default RecentlyViewedSection;