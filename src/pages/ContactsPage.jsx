import ShopMap from '../components/ShopMap';

function ContactsPage({ onNavigate, theme = 'dark' }) {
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
        <span className="breadcrumbs__current">Контакты</span>
      </nav>

      <h1 className="page-title">Контакты и поддержка</h1>

      <div className="products-grid" style={{ marginBottom: '32px' }}>
        <article className="product-card">
          <h2 className="product-card__title">Телефон</h2>
          <p className="product-card__description">
            Отвечаем на вопросы по наличию, подбору и статусу заказа.
          </p>
          <p className="product-card__price">+7 (800) 555-35-35</p>
        </article>

        <article className="product-card">
          <h2 className="product-card__title">Электронная почта</h2>
          <p className="product-card__description">
            Для уточнения характеристик, возвратов и обращений по заказам.
          </p>
          <p className="product-card__price">support@shopproject.ru</p>
        </article>

        <article className="product-card">
          <h2 className="product-card__title">График и самовывоз</h2>
          <p className="product-card__description">
            Пн–Сб: 10:00–20:00, Вс: выходной. Пункт выдачи — ул. Примерная, д. 12.
          </p>
          <p className="product-card__price">Ежедневно</p>
        </article>
      </div>

      <div className="section" style={{ marginBottom: '32px' }}>
        <h2 className="section__title">Пункт выдачи на карте</h2>
        <ShopMap theme={theme} />
      </div>

      <div className="section">
        <h2 className="section__title">Частые вопросы по работе магазина</h2>
        <div className="faq-list">
          <details className="faq-item" open>
            <summary className="faq-item__question">
              Как быстро перезвонят после заявки?
            </summary>
            <p className="faq-item__answer">
              Обычно менеджер связывается в течение 30–60 минут в рабочее время (Пн–Сб с 10:00 до 20:00).
            </p>
          </details>

          <details className="faq-item">
            <summary className="faq-item__question">
              Есть ли гарантия на комплектующие и периферию?
            </summary>
            <p className="faq-item__answer">
              Да, на все товары действует официальная гарантия от 12 до 36 месяцев.
            </p>
          </details>

          <details className="faq-item">
            <summary className="faq-item__question">
              Как работает самовывоз и оплата?
            </summary>
            <p className="faq-item__answer">
              После подтверждения заявки товар бронируется в пункте выдачи на 3 дня.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

export default ContactsPage;