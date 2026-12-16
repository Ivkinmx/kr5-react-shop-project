import { useState } from 'react';

const INITIAL_REVIEWS = [
  {
    id: 1,
    author: 'Алексей М.',
    date: '18.10.2026',
    productTitle: 'Phantom Wireless Pro 2',
    rating: 5,
    text: 'Заказывал мышь Phantom Wireless Pro 2. Доставили быстро, качество на высоте, люфтов нет. Очень доволен покупкой!',
  },
  {
    id: 2,
    author: 'Мария К.',
    date: '15.10.2026',
    productTitle: 'Общий отзыв о магазине',
    rating: 5,
    text: 'Отличный интернет-магазин, удобная навигация и быстрая подборка комплектующих.',
  },
  {
    id: 3,
    author: 'Денис Р.',
    date: '24.11.2026',
    productTitle: 'Игровой ПК Hydra Liquid Custom Edition',
    rating: 5,
    text: 'Брал кастомную сборку под тяжёлые задачи и игры — тихо, холодно, всё настроено и готово к работе из коробки.',
  },
  {
    id: 4,
    author: 'Анна В.',
    date: '02.12.2026',
    productTitle: 'Монитор Prism 27" QHD 165Hz',
    rating: 4,
    text: 'Отличная цветопередача и плавность 165 Гц. Удобно работать с графикой и отдыхать вечером.',
  },
];

const FEEDBACK_FACTS = [
  {
    step: 'ФАКТ 1',
    title: 'Проверка перед отправкой',
    text: 'Каждая сборка и устройство проходят базовую проверку стабильности и комплектности перед передачей.',
  },
  {
    step: 'ФАКТ 2',
    title: 'Честные оценки без накруток',
    text: 'Показываем реальный рейтинг и впечатления покупателей по конкретным моделям и общим заказам.',
  },
  {
    step: 'ФАКТ 3',
    title: 'Удобный подбор под задачи',
    text: 'Отзывы помогают сравнить варианты для учёбы, офиса, творчества и игр до оформления заявки.',
  },
  {
    step: 'ФАКТ 4',
    title: 'Живая обратная связь',
    text: 'Каждый новый отзыв сразу попадает в общую ленту и обновляет среднюю оценку магазина.',
  },
];

const RATING_LABELS = {
  1: 'Ужасно',
  2: 'Плохо',
  3: 'Нормально',
  4: 'Хорошо',
  5: 'Отлично',
};

function StarRatingInput({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  const activeRating = hovered || value;

  return (
    <div
      className="star-rating-input"
      role="radiogroup"
      aria-label="Оценка от 1 до 5 звёзд"
    >
      <div className="star-rating-input__stars">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= activeRating;
          return (
            <button
              key={star}
              type="button"
              className={`star-btn ${isFilled ? 'star-btn--active' : ''}`}
              onClick={() => onChange(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              aria-label={`${star} из 5 звёзд`}
              aria-checked={value === star}
              role="radio"
            >
              ★
            </button>
          );
        })}
      </div>
      <span className="star-rating-input__label">
        {value} / 5 — {RATING_LABELS[value]}
      </span>
    </div>
  );
}

function renderStars(rating) {
  const safeRating = Math.min(5, Math.max(1, Number(rating) || 5));
  return '★'.repeat(safeRating) + '☆'.repeat(5 - safeRating);
}

function ReviewsPage({ products = [], onNavigate }) {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [author, setAuthor] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('Общий отзыв о магазине');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [filterProduct, setFilterProduct] = useState('all');
  const [errorMsg, setErrorMsg] = useState('');
  const [showForm, setShowForm] = useState(false);

  const productOptions = [
    'Общий отзыв о магазине',
    ...products.map((item) => item.title).filter(Boolean),
  ];

  const uniqueProductOptions = [...new Set(productOptions)];

  function handleAddReview(e) {
    e.preventDefault();
    setErrorMsg('');

    if (!author.trim() || !text.trim()) {
      setErrorMsg('Пожалуйста, заполните имя и текст отзыва.');
      return;
    }

    const newReview = {
      id: Date.now(),
      author: author.trim(),
      date: new Date().toLocaleDateString('ru-RU'),
      productTitle: selectedProduct,
      rating,
      text: text.trim(),
    };

    setReviews((prev) => [newReview, ...prev]);
    setAuthor('');
    setSelectedProduct(uniqueProductOptions[0] || 'Общий отзыв о магазине');
    setRating(5);
    setText('');
    setShowForm(false);
  }

  const visibleReviews =
    filterProduct === 'all'
      ? reviews
      : reviews.filter((item) => item.productTitle === filterProduct);

  const totalReviews = reviews.length;
  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce((sum, item) => sum + (Number(item.rating) || 5), 0) /
          totalReviews
        ).toFixed(1)
      : '5.0';
  const highRatingCount = reviews.filter(
    (item) => (Number(item.rating) || 0) >= 4
  ).length;

  // Дублируем массив, чтобы бегущая лента шла бесшовно
  const marqueeItems =
    visibleReviews.length > 0 ? [...visibleReviews, ...visibleReviews] : [];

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
        <span className="breadcrumbs__current">Отзывы покупателей</span>
      </nav>

      <div className="reviews-header">
        <div>
          <h1 className="page-title reviews-header__title">Отзывы покупателей</h1>
          <p className="reviews-summary">
            Средняя оценка: <strong>★ {averageRating}</strong> ({totalReviews}{' '}
            отзывов)
          </p>
        </div>

        <button
          type="button"
          className="button button--primary"
          onClick={() => {
            setErrorMsg('');
            setShowForm((prev) => !prev);
          }}
        >
          {showForm ? 'Закрыть форму' : 'Оставить отзыв'}
        </button>
      </div>

      <div className="reviews-summary__grid">
        <div className="reviews-summary__card">
          <span className="reviews-summary__value">★ {averageRating}</span>
          <span className="reviews-summary__label">Средний рейтинг</span>
        </div>
        <div className="reviews-summary__card">
          <span className="reviews-summary__value">{totalReviews}</span>
          <span className="reviews-summary__label">Всего отзывов</span>
        </div>
        <div className="reviews-summary__card">
          <span className="reviews-summary__value">
            {totalReviews > 0
              ? Math.round((highRatingCount / totalReviews) * 100)
              : 100}
            %
          </span>
          <span className="reviews-summary__label">Оценок 4–5 звёзд</span>
        </div>
      </div>

      {showForm && (
        <form
          className="order-form review-form"
          onSubmit={handleAddReview}
          noValidate
          style={{ marginBottom: '24px', maxWidth: '640px' }}
        >
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="review-author">
              Ваше имя *
            </label>
            <input
              id="review-author"
              className="order-form__input"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Например, Максим"
            />
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="review-product">
              Товар
            </label>
            <select
              id="review-product"
              className="order-form__select"
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
            >
              {uniqueProductOptions.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>

          <div className="order-form__field">
            <span className="order-form__label">Оценка *</span>
            <StarRatingInput value={rating} onChange={setRating} />
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="review-text">
              Текст отзыва *
            </label>
            <textarea
              id="review-text"
              className="order-form__textarea"
              rows="3"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Расскажите о качестве сборки, доставке или впечатлениях от товара"
            />
          </div>

          {errorMsg && (
            <p
              role="alert"
              style={{ color: 'var(--color-danger)', fontWeight: 600 }}
            >
              {errorMsg}
            </p>
          )}

          <div className="order-form__actions">
            <button type="submit" className="button button--primary">
              Добавить отзыв
            </button>
          </div>
        </form>
      )}

      <div className="reviews-filter">
        <label htmlFor="reviews-filter-select" className="reviews-filter__label">
          Фильтр по товару:
        </label>
        <select
          id="reviews-filter-select"
          className="order-form__select reviews-filter__select"
          value={filterProduct}
          onChange={(e) => setFilterProduct(e.target.value)}
        >
          <option value="all">Все отзывы ({totalReviews})</option>
          {uniqueProductOptions.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </select>
      </div>

      {visibleReviews.length === 0 ? (
        <p>По выбранному товару отзывов пока нет.</p>
      ) : (
        <div
          className="reviews-marquee"
          aria-label="Бегущая лента отзывов"
        >
          <div className="reviews-marquee__track">
            {marqueeItems.map((review, index) => (
              <article
                className="review-card reviews-marquee__card"
                key={`${review.id}-${index}`}
              >
                <div className="review-card__top">
                  <div>
                    <strong className="review-card__author">{review.author}</strong>
                    <span className="review-card__product">
                      {review.productTitle}
                    </span>
                  </div>
                  <div className="review-card__meta">
                    <span
                      className="review-card__stars"
                      aria-label={`Оценка ${review.rating} из 5`}
                    >
                      {renderStars(review.rating)}
                    </span>
                    <time className="review-card__date">{review.date}</time>
                  </div>
                </div>
                <p className="review-card__text">{review.text}</p>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="reviews-timeline-section">
        <div className="reviews-timeline-section__header">
          <h2 className="section__title">Как устроена обратная связь</h2>
          <p className="section__subtitle">
            Ключевые принципы работы с отзывами и подбором техники в магазине.
          </p>
        </div>

        <ol className="reviews-timeline">
          {FEEDBACK_FACTS.map((item) => (
            <li className="reviews-timeline__item" key={item.step}>
              <span className="reviews-timeline__step">{item.step}</span>
              <h3 className="reviews-timeline__title">{item.title}</h3>
              <p className="reviews-timeline__text">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ReviewsPage;