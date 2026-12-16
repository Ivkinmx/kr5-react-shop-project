import ReviewsSection from '../components/ReviewsSection';

function HomePage({ products, reviews = [], onNavigate, onAddToCart }) {
  const popularProducts = products.slice(0, 3);

  return (
    <>
      <section className="hero">
        <h1>Интернет-магазин комплектующих и периферии</h1>
        <p>
          Подбор игровых мышей, видеокарт и ПК-комплектующих по вашему бюджету,
          актуальные цены и быстрое оформление заказа.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
          <button
            type="button"
            className="button button--primary"
            onClick={() => onNavigate('catalog')}
          >
            Перейти в каталог
          </button>
          <button
            type="button"
            className="button button--secondary"
            onClick={() => onNavigate('cart')}
          >
            Открыть корзину
          </button>
        </div>
      </section>

      <section className="section" id="popular">
        <h2 className="section__title">Популярные товары</h2>

        <div className="products-grid">
          {popularProducts.map((item) => (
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
              <p className="product-card__description">{item.description}</p>
              <p className="product-card__price">
                {item.price.toLocaleString('ru-RU')} руб.
              </p>
              <div className="product-card__actions">
                <button
                  type="button"
                  className="button button--primary"
                  onClick={() => {
                    onAddToCart(item);
                    onNavigate('cart');
                  }}
                >
                  В корзину
                </button>
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => onNavigate('catalog')}
                >
                  В каталог
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section roadmap" aria-labelledby="roadmap-title">
        <h2 className="roadmap__heading" id="roadmap-title">
          Почему выбирают Setup_Builder
        </h2>

        <ol className="timeline">
          <li className="timeline__item">
            <span className="timeline__step">Факт 1</span>
            <h3 className="timeline__title">Идея и структура</h3>
            <p className="timeline__text">
              Подбираем периферию, комплектующие и готовые ПК под задачи работы, учёбы и игр.
            </p>
          </li>

          <li className="timeline__item">
            <span className="timeline__step">Факт 2</span>
            <h3 className="timeline__title">Каталог и фильтры</h3>
            <p className="timeline__text">
              Удобный каталог с поиском, фильтрацией по категории и сортировкой без лишнего шума.
            </p>
          </li>

          <li className="timeline__item">
            <span className="timeline__step">Факт 3</span>
            <h3 className="timeline__title">Актуальный ассортимент</h3>
            <p className="timeline__text">
              На карточках товаров собраны ключевые параметры, описание и актуальная цена.
            </p>
          </li>

          <li className="timeline__item">
            <span className="timeline__step">Факт 4</span>
            <h3 className="timeline__title">Корзина и быстрая заявка</h3>
            <p className="timeline__text">
              Оформление заказа занимает минуту, а отзывы помогают оценить выбор других покупателей.
            </p>
          </li>
        </ol>
      </section>
      <ReviewsSection
        reviews={reviews}
        limit={3}
        showAllButton
        onOpenReviewsPage={() => onNavigate('reviews')}
      />
      
    </>
  );
}

export default HomePage;
