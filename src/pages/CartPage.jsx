import { useState } from 'react';

function CartPage({ cart, onRemoveItem, onUpdateQty, onClearCart, onNavigate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  
const validItems = Array.isArray(cart) ? cart.filter(Boolean) : [];
const totalPrice = (Array.isArray(cart) ? cart : []).reduce((sum, entry) => {
  if (!entry || !entry.product) return sum;
  const price = Number(entry.product.price) || 0;
  const qty = Number(entry.qty) || 1;
  return sum + price * qty;
}, 0);
  function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim()) {
      setErrorMsg('Укажите имя и e-mail для оформления заявки.');
      return;
    }

    if (cart.length === 0) {
      setErrorMsg('Корзина пуста — сначала добавьте товары из каталога.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setComment('');
    onClearCart();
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
        <span className="breadcrumbs__current">Корзина</span>
      </nav>

      <h1 className="page-title">Корзина и оформление заказа</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
        {cart.length === 0 ? (
          <p>
            В корзине пока нет товаров.{' '}
            <button
              type="button"
              className="button button--primary"
              onClick={() => onNavigate('catalog')}
            >
              Перейти в каталог
            </button>
          </p>
        ) : (
          <>
            {cart.map(({ product, qty }) => (
              <div className="cart-item" key={product.id}>
                <div>
                  <strong>{product.title}</strong> —{' '}
                  <span>{(product.price * qty).toLocaleString('ru-RU')} руб.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    type="button"
                    className="button button--secondary"
                    onClick={() => onUpdateQty(product.id, qty - 1)}
                  >
                    −
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    className="button button--secondary"
                    onClick={() => onUpdateQty(product.id, qty + 1)}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="button button--secondary"
                    onClick={() => onRemoveItem(product.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}

            <p className="product-card__price">
              Итого: {totalPrice.toLocaleString('ru-RU')} руб.
            </p>
          </>
        )}
      </div>

      <form className="order-form" onSubmit={handleSubmit} noValidate style={{ maxWidth: '640px' }}>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="cart-name">
            Имя *
          </label>
          <input
            id="cart-name"
            className="order-form__input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Введите ваше имя"
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="cart-email">
            E-mail *
          </label>
          <input
            id="cart-email"
            className="order-form__input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@mail.ru"
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="cart-phone">
            Телефон
          </label>
          <input
            id="cart-phone"
            className="order-form__input"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+7 (900) 000-00-00"
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="cart-comment">
            Комментарий к заказу
          </label>
          <textarea
            id="cart-comment"
            className="order-form__textarea"
            rows="3"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Способ доставки или пожелания"
          />
        </div>

        {errorMsg && (
          <p role="alert" style={{ color: 'var(--color-danger)', fontWeight: 600 }}>
            {errorMsg}
          </p>
        )}

        <div className="order-form__actions">
          <button type="submit" className="button button--primary">
            Оформить заказ
          </button>
        </div>
      </form>

      {submitted && (
        <p className="success-message" style={{ marginTop: '16px', color: 'var(--color-success)', fontWeight: 600 }}>
          Заявка успешно оформлена! Менеджер свяжется с вами для подтверждения.
        </p>
      )}
    </section>
  );
}

export default CartPage;