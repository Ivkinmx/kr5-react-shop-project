const DEFAULT_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Артём К.',
    productTitle: 'Игровой ПК Hydra Liquid Custom Edition',
    rating: 5,
    text: 'Сборка пришла аккуратной, кабель-менеджмент образцовый, под нагрузкой держит ровные частоты без лишнего шума.',
    date: '12.11.2026',
  },
  {
    id: 'rev-2',
    author: 'Дарья С.',
    productTitle: 'Compact Office pc 2024',
    rating: 5,
    text: 'Взяли для учёбы и офисных задач — места почти не занимает, работает шустро и тихо.',
    date: '04.11.2026',
  },
  {
    id: 'rev-3',
    author: 'Илья М.',
    productTitle: 'Монитор Prism 27" QHD 165Hz',
    rating: 4,
    text: 'Картинка чёткая, герцовка ощущается сразу. За свои деньги отличный вариант для работы и игр.',
    date: '28.10.2026',
  },
];

function renderStars(rating = 5) {
  const safeRating = Math.max(1, Math.min(5, Number(rating) || 5));
  return '★'.repeat(safeRating) + '☆'.repeat(5 - safeRating);
}

function ReviewsSection({
  reviews = DEFAULT_REVIEWS,
  limit,
  title = 'Отзывы покупателей',
  subtitle = 'Впечатления клиентов о сборках, мониторах и периферии.',
  showAllButton = false,
  onOpenReviewsPage,
}) {
  const list =
    Array.isArray(reviews) && reviews.length > 0 ? reviews : DEFAULT_REVIEWS;
  const visibleReviews =
    typeof limit === 'number' ? list.slice(0, limit) : list;

  return (
    <section className="section home-reviews">
      <div className="section__header">
        <div>
          <h2 className="section__title">{title}</h2>
          {subtitle && <p className="section__subtitle">{subtitle}</p>}
        </div>

        {showAllButton && onOpenReviewsPage && (
          <button
            type="button"
            className="button button--secondary"
            onClick={onOpenReviewsPage}
          >
            Все отзывы
          </button>
        )}
      </div>

      <div className="reviews-grid">
        {visibleReviews.map((rev) => (
          <article className="review-card" key={rev.id}>
            <div className="review-card__top">
              <div>
                <h3 className="review-card__author">{rev.author}</h3>
                {rev.productTitle && (
                  <p className="review-card__product">{rev.productTitle}</p>
                )}
              </div>
              <span
                className="review-card__stars"
                aria-label={`Оценка ${rev.rating} из 5`}
              >
                {renderStars(rev.rating)}
              </span>
            </div>

            <p className="review-card__text">{rev.text}</p>

            {rev.date && <span className="review-card__date">{rev.date}</span>}
          </article>
        ))}
      </div>
    </section>
  );
}

export default ReviewsSection;