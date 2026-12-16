import { useState } from 'react';

function AccountPage({
  user,
  onLogin,
  onRegister,
  onUpdateProfile,
  onLogout,
  orders = [],
  favorites = [],
  products = [],
  onToggleFavorite,
  onAddToCart,
  onNavigate,
}) {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Состояния для редактирования профиля
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'orders' | 'favorites'
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editAddress, setEditAddress] = useState(user?.address || '');
  const [savedNotice, setSavedNotice] = useState(false);

  function switchAuthMode(nextMode) {
    setAuthMode(nextMode);
    setErrorMsg('');
  }

  function handleAuthSubmit(e) {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Введите e-mail и пароль.');
      return;
    }

    if (authMode === 'register') {
      if (!name.trim()) {
        setErrorMsg('Укажите ваше имя.');
        return;
      }
      if (password.length < 4) {
        setErrorMsg('Пароль должен содержать минимум 4 символа.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Пароли не совпадают.');
        return;
      }

      const result = onRegister({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password,
      });

      if (!result.ok) {
        setErrorMsg(result.message);
        return;
      }

      setEditName(name.trim());
      setEditEmail(email.trim().toLowerCase());
      setEditPhone(phone.trim());
      setEditAddress('');
    } else {
      const result = onLogin({
        email: email.trim().toLowerCase(),
        password,
      });

      if (!result.ok) {
        setErrorMsg(result.message);
        return;
      }

      setEditName(result.user.name || '');
      setEditEmail(result.user.email || '');
      setEditPhone(result.user.phone || '');
      setEditAddress(result.user.address || '');
    }

    setPassword('');
    setConfirmPassword('');
  }

  function handleProfileSave(e) {
    e.preventDefault();
    if (!editName.trim() || !editEmail.trim()) return;

    onUpdateProfile({
      name: editName.trim(),
      email: editEmail.trim().toLowerCase(),
      phone: editPhone.trim(),
      address: editAddress.trim(),
    });

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  }

  const favoriteProducts = products.filter((item) => favorites.includes(item.id));

  // === ЭКРАН ВХОДА / РЕГИСТРАЦИИ ===
  if (!user) {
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
          <span className="breadcrumbs__current">
            {authMode === 'login' ? 'Вход в аккаунт' : 'Регистрация'}
          </span>
        </nav>

        <div className="auth-card">
          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'login'}
              className={`auth-tabs__btn ${authMode === 'login' ? 'auth-tabs__btn--active' : ''}`}
              onClick={() => switchAuthMode('login')}
            >
              Вход
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'register'}
              className={`auth-tabs__btn ${authMode === 'register' ? 'auth-tabs__btn--active' : ''}`}
              onClick={() => switchAuthMode('register')}
            >
              Регистрация
            </button>
          </div>

          <h1 className="page-title" style={{ marginBottom: '8px' }}>
            {authMode === 'login' ? 'С возвращением!' : 'Создать аккаунт'}
          </h1>
          <p className="auth-card__subtitle">
            {authMode === 'login'
              ? 'Войдите, чтобы видеть историю заказов и сохранённые товары.'
              : 'Зарегистрируйтесь для быстрого оформления заказов и управления профилем.'}
          </p>

          <form className="order-form" onSubmit={handleAuthSubmit} noValidate>
            {authMode === 'register' && (
              <div className="order-form__field">
                <label className="order-form__label" htmlFor="auth-name">
                  Имя *
                </label>
                <input
                  id="auth-name"
                  className="order-form__input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Максим"
                />
              </div>
            )}

            <div className="order-form__field">
              <label className="order-form__label" htmlFor="auth-email">
                E-mail *
              </label>
              <input
                id="auth-email"
                className="order-form__input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@shopproject.ru"
              />
            </div>

            {authMode === 'register' && (
              <div className="order-form__field">
                <label className="order-form__label" htmlFor="auth-phone">
                  Телефон
                </label>
                <input
                  id="auth-phone"
                  className="order-form__input"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (900) 000-00-00"
                />
              </div>
            )}

            <div className="order-form__field">
              <label className="order-form__label" htmlFor="auth-password">
                Пароль *
              </label>
              <input
                id="auth-password"
                className="order-form__input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Минимум 4 символа"
              />
            </div>

            {authMode === 'register' && (
              <div className="order-form__field">
                <label className="order-form__label" htmlFor="auth-confirm">
                  Повторите пароль *
                </label>
                <input
                  id="auth-confirm"
                  className="order-form__input"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Повторите пароль"
                />
              </div>
            )}

            {errorMsg && (
              <p role="alert" style={{ color: 'var(--color-danger)', fontWeight: 600 }}>
                {errorMsg}
              </p>
            )}

            <div className="order-form__actions">
              <button type="submit" className="button button--primary" style={{ width: '100%' }}>
                {authMode === 'login' ? 'Войти' : 'Зарегистрироваться'}
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }

  // === ЭКРАН ЛИЧНОГО КАБИНЕТА ===
  const initials = (user.name || 'U').slice(0, 1).toUpperCase();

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
        <span className="breadcrumbs__current">Личный кабинет</span>
      </nav>

      <div className="profile-header">
        <div className="profile-header__info">
          <div className="profile-avatar" aria-hidden="true">
            {initials}
          </div>
          <div>
            <h1 className="page-title" style={{ marginBottom: '4px' }}>
              {user.name}
            </h1>
            <p className="profile-header__meta">
              {user.email} {user.phone ? `• ${user.phone}` : ''}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="button button--secondary"
          onClick={onLogout}
        >
          Выйти из аккаунта
        </button>
      </div>

      <div className="profile-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'profile'}
          className={`profile-tabs__btn ${activeTab === 'profile' ? 'profile-tabs__btn--active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Личные данные
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'orders'}
          className={`profile-tabs__btn ${activeTab === 'orders' ? 'profile-tabs__btn--active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          История заказов ({orders.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'favorites'}
          className={`profile-tabs__btn ${activeTab === 'favorites' ? 'profile-tabs__btn--active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          Избранное ({favoriteProducts.length})
        </button>
      </div>

      {activeTab === 'profile' && (
        <form
          className="order-form"
          onSubmit={handleProfileSave}
          style={{ maxWidth: '640px' }}
        >
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="prof-name">
              Имя *
            </label>
            <input
              id="prof-name"
              className="order-form__input"
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              required
            />
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="prof-email">
              E-mail *
            </label>
            <input
              id="prof-email"
              className="order-form__input"
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              required
            />
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="prof-phone">
              Телефон
            </label>
            <input
              id="prof-phone"
              className="order-form__input"
              type="tel"
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
              placeholder="+7 (900) 000-00-00"
            />
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="prof-address">
              Адрес доставки по умолчанию
            </label>
            <input
              id="prof-address"
              className="order-form__input"
              type="text"
              value={editAddress}
              onChange={(e) => setEditAddress(e.target.value)}
              placeholder="Город, улица, дом, квартира"
            />
          </div>

          <div className="order-form__actions">
            <button type="submit" className="button button--primary">
              Сохранить изменения
            </button>
            {savedNotice && (
              <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                Данные сохранены
              </span>
            )}
          </div>
        </form>
      )}

      {activeTab === 'orders' && (
        <div className="orders-history">
          {orders.length === 0 ? (
            <p>
              У вас пока нет оформленных заказов.{' '}
              <button
                type="button"
                className="button button--primary"
                onClick={() => onNavigate('catalog')}
              >
                Перейти в каталог
              </button>
            </p>
          ) : (
            orders.map((order) => (
              <article className="order-history-card" key={order.id}>
                <div className="order-history-card__top">
                  <div>
                    <strong>Заказ #{order.id}</strong>
                    <span className="order-history-card__date"> от {order.date}</span>
                  </div>
                  <span className="order-history-card__status">{order.status}</span>
                </div>

                <ul className="order-history-card__items">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      {item.title} × {item.qty} —{' '}
                      {(item.price * item.qty).toLocaleString('ru-RU')} руб.
                    </li>
                  ))}
                </ul>

                <p className="product-card__price" style={{ marginTop: '8px' }}>
                  Итого: {order.totalPrice.toLocaleString('ru-RU')} руб.
                </p>
              </article>
            ))
          )}
        </div>
      )}

      {activeTab === 'favorites' && (
        <div>
          {favoriteProducts.length === 0 ? (
            <p>
              В избранном пока пусто. Добавляйте понравившиеся товары звёздочкой в каталоге.
            </p>
          ) : (
            <div className="products-grid">
              {favoriteProducts.map((item) => (
                <article className="product-card" key={item.id}>
                  <div className="product-card__image-wrapper">
                    <img
                      className="product-card__image"
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                    />
                  </div>
                  <h3 className="product-card__title">{item.title}</h3>
                  <p className="product-card__price">
                    {item.price.toLocaleString('ru-RU')} руб.
                  </p>
                  <div className="product-card__actions">
                    <button
                      type="button"
                      className="button button--primary"
                      onClick={() => onAddToCart(item)}
                    >
                      В корзину
                    </button>
                    <button
                      type="button"
                      className="button button--secondary"
                      onClick={() => onToggleFavorite(item.id)}
                    >
                      Убрать
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default AccountPage;