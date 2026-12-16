function CompareSection({
  items = [],
  onRemoveItem,
  onClearAll,
  onAddToCart,
  onSelectProduct,
}) {
  if (!Array.isArray(items) || items.length < 2) {
    return null;
  }

  const specLabels = [];
  items.forEach((item) => {
    if (Array.isArray(item.specs)) {
      item.specs.forEach((spec) => {
        if (spec?.label && !specLabels.includes(spec.label)) {
          specLabels.push(spec.label);
        }
      });
    }
  });

  function getSpecValue(item, label) {
    if (!Array.isArray(item.specs)) return '—';
    const found = item.specs.find((s) => s.label === label);
    return found?.value || '—';
  }

  return (
    <section className="section compare-section" aria-label="Сравнение товаров">
      <div className="section__header">
        <div>
          <h2 className="section__title">Сравнение товаров ({items.length} / 3)</h2>
          <p className="section__subtitle">
            Сравнение цены, наличия, рейтинга и характеристик выбранных позиций.
          </p>
        </div>

        <button
          type="button"
          className="button button--secondary"
          onClick={onClearAll}
        >
          Очистить сравнение
        </button>
      </div>

      <div className="compare-table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th className="compare-table__param-col">Параметр</th>
              {items.map((item) => (
                <th key={item.id} className="compare-table__item-col">
                  <div className="compare-card-head">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="compare-card-head__img"
                    />
                    <button
                      type="button"
                      className="compare-card-head__title-btn"
                      onClick={() => onSelectProduct?.(item.id)}
                    >
                      {item.title}
                    </button>
                    <button
                      type="button"
                      className="compare-card-head__remove"
                      onClick={() => onRemoveItem?.(item.id)}
                    >
                      Убрать
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Категория</td>
              {items.map((item) => (
                <td key={item.id}>{item.category || '—'}</td>
              ))}
            </tr>

            <tr>
              <td>Цена</td>
              {items.map((item) => (
                <td key={item.id}>
                  <strong>{Number(item.price).toLocaleString('ru-RU')} руб.</strong>
                  {item.discountPercent > 0 && (
                    <span className="compare-discount"> (-{item.discountPercent}%)</span>
                  )}
                </td>
              ))}
            </tr>

            <tr>
              <td>Рейтинг</td>
              {items.map((item) => (
                <td key={item.id}>★ {item.rating ?? '—'}</td>
              ))}
            </tr>

            <tr>
              <td>Наличие</td>
              {items.map((item) => (
                <td key={item.id}>
                  {item.isAvailable ? 'В наличии' : 'Нет в наличии'}
                </td>
              ))}
            </tr>

            {specLabels.map((label) => (
              <tr key={label}>
                <td>{label}</td>
                {items.map((item) => (
                  <td key={item.id}>{getSpecValue(item, label)}</td>
                ))}
              </tr>
            ))}

            <tr>
              <td>Действие</td>
              {items.map((item) => (
                <td key={item.id}>
                  <button
                    type="button"
                    className="button button--primary"
                    disabled={!item.isAvailable}
                    onClick={() => onAddToCart?.(item)}
                  >
                    {item.isAvailable ? 'В корзину' : 'Нет в наличии'}
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default CompareSection;