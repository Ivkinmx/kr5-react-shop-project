import { useState } from 'react';

function OrderForm({ cart, onRemoveItem, onClearCart }) {
  const [customerName, setCustomerName] = useState('');
  const [contact, setContact] = useState('');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  function handleSubmit(e) {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim() || !contact.trim()) {
      setFormError('Заполни имя и контакт для связи.');
      return;
    }

    if (cart.length === 0) {
      setFormError('Добавь хотя бы один товар в корзину перед отправкой заявки.');
      return;
    }

    setSubmittedOrder({
      id: `ORD-${Date.now().toString().slice(-6)}`,
      customerName: customerName.trim(),
      contact: contact.trim(),
      comment: comment.trim(),
      totalItems,
      totalPrice,
    });

    setCustomerName('');
    setContact('');
    setComment('');
    onClearCart();
  }

  return (
    <section className="order-section" aria-label="Корзина и оформление заявки">
      <h2>Корзина и заявка</h2>

      <div className="cart-box">
        {cart.length === 0 ? (
          <p>Корзина пока пуста.</p>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map(({ product, qty }) => (
                <li key={product.id} className="cart-list__item">
                  <span>
                    {product.title} × {qty} —{' '}
                    <strong>{(product.price * qty).toLocaleString('ru-RU')} руб.</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(product.id)}
                  >
                    Удалить
                  </button>
                </li>
              ))}
            </ul>
            <p className="cart-box__total">
              Товаров: <strong>{totalItems}</strong> | Итого:{' '}
              <strong>{totalPrice.toLocaleString('ru-RU')} руб.</strong>
            </p>
          </>
        )}
      </div>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <label className="order-form__field">
          <span>Ваше имя *</span>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Максим"
          />
        </label>

        <label className="order-form__field">
          <span>Телефон или Telegram / Email *</span>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+7 999 000-00-00"
          />
        </label>

        <label className="order-form__field">
          <span>Комментарий к заказу</span>
          <textarea
            rows="3"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Удобное время для связи или детали доставки..."
          />
        </label>

        {formError && <p role="alert" className="order-form__error">{formError}</p>}

        <button type="submit" className="order-form__submit">
          Оформить заявку
        </button>
      </form>

      {submittedOrder && (
        <div className="order-success" role="status">
          <p>
            Заявка <strong>{submittedOrder.id}</strong> принята! Спасибо,{' '}
            {submittedOrder.customerName}.
          </p>
          <p>
            Позиций: {submittedOrder.totalItems}, сумма:{' '}
            {submittedOrder.totalPrice.toLocaleString('ru-RU')} руб.
          </p>
        </div>
      )}
    </section>
  );
}

export default OrderForm;