import { useEffect, useRef, useState } from 'react';

function Header({
  currentPage,
  onNavigate,
  cartCount,
  favoritesCount,
  theme,
  onToggleTheme,
  user,
  products = [],
  searchQuery = '',
  onSearchChange,
  onOpenSearch,
  onSearchSubmit,
  onSelectProduct,
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const searchBoxRef = useRef(null);

  const links = [
    { id: 'home', label: 'Главная' },
    { id: 'catalog', label: 'Каталог' },
    { id: 'reviews', label: 'Отзывы' },
    { id: 'contacts', label: 'Контакты' },
  ];

  const trimmedQuery = (searchQuery || '').trim().toLowerCase();

  const matchedProducts = trimmedQuery
    ? (products || [])
        .filter((item) => {
          const haystack = [
            item.title,
            item.category,
            item.description,
            item.fullDescription,
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          return haystack.includes(trimmedQuery);
        })
        .slice(0, 5)
    : [];

  useEffect(() => {
    function handleOutsideClick(e) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  function handleFormSubmit(e) {
    e.preventDefault();
    setIsDropdownOpen(false);
    onSearchSubmit?.(searchQuery);
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand-group">
          <button
            type="button"
            className="site-header__logo"
            onClick={() => onNavigate('home')}
          >
            Setup_Builder
          </button>

          <nav className="site-nav" aria-label="Основная навигация">
            <ul className="site-nav__list">
              {links.map((link) => (
                <li className="site-nav__item" key={link.id}>
                  <button
                    type="button"
                    className={`site-nav__link ${
                      currentPage === link.id ? 'site-nav__link--active' : ''
                    }`}
                    onClick={() => onNavigate(link.id)}
                  >
                    {link.label}
                    {link.id === 'catalog' && favoritesCount > 0
                      ? ` (★ ${favoritesCount})`
                      : ''}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="site-header__contacts">
          <a href="tel:+78005553535" className="site-header__phone">
            +7 (800) 555-35-35
          </a>
          <span className="site-header__support">Поддержка 24/7</span>
        </div>

        <div className="site-header__actions">
          <div className="messenger-group" aria-label="Мессенджеры">
            <a
              href="https://t.me/shopproject_support"
              target="_blank"
              rel="noopener noreferrer"
              className="messenger-btn"
              title="Telegram"
              aria-label="Написать в Telegram"
            >
              TG
            </a>
            <a
              href="https://wa.me/78005553535"
              target="_blank"
              rel="noopener noreferrer"
              className="messenger-btn"
              title="WhatsApp"
              aria-label="Написать в WhatsApp"
            >
              WA
            </a>
          </div>

          <button
            className="theme-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label="Переключить тему"
            title={
              theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'
            }
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={onOpenSearch}
            aria-label="Открыть поиск"
            title="Поиск по сайту (Ctrl+K)"
          >
            🔍
          </button>
          <button
            type="button"
            className="button button--primary site-header__btn"
            onClick={() => onNavigate('cart')}
          >
            Корзина ({cartCount})
          </button>

          <button
            type="button"
            className={`button ${
              currentPage === 'account' ? 'button--primary' : 'button--secondary'
            } site-header__btn`}
            onClick={() => onNavigate('account')}
          >
            {user ? `👤 ${user.name}` : 'Войти'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;