import { useEffect, useRef } from 'react';

const SITE_SECTIONS = [
  {
    id: 'home',
    title: 'Главная',
    subtitle: 'Подборка техники, новинки и преимущества магазина',
    keywords: 'главная старт новинки обзор',
  },
  {
    id: 'catalog',
    title: 'Каталог',
    subtitle: 'Все товары, фильтры по категориям, цене и сравнение',
    keywords: 'каталог товары фильтры сравнение купить',
  },
  {
    id: 'reviews',
    title: 'Отзывы',
    subtitle: 'Оценки покупателей и форма добавления отзыва',
    keywords: 'отзывы рейтинг оценки мнения',
  },
  {
    id: 'contacts',
    title: 'О нас и контакты',
    subtitle: 'Адрес магазина, карта проезда, доставка и поддержка 24/7',
    keywords: 'о нас контакты адрес карта доставка телефон поддержка',
  },
  {
    id: 'cart',
    title: 'Корзина',
    subtitle: 'Добавленные товары, количество и оформление заказа',
    keywords: 'корзина заказ доставка оплата',
  },
  {
    id: 'account',
    title: 'Личный кабинет',
    subtitle: 'Профиль, избранные товары и история заказов',
    keywords: 'кабинет профиль вход избранное заказы',
  },
];

function SearchModal({
  isOpen,
  onClose,
  products = [],
  searchQuery = '',
  onSearchChange,
  onSearchSubmit,
  onSelectProduct,
  onNavigate,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const query = searchQuery.trim().toLowerCase();

  const matchedSections = query
    ? SITE_SECTIONS.filter((sec) =>
        `${sec.title} ${sec.subtitle} ${sec.keywords}`
          .toLowerCase()
          .includes(query)
      )
    : SITE_SECTIONS.slice(0, 3);

  const matchedProducts = query
    ? products
        .filter((item) =>
          [item.title, item.category, item.description]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
            .includes(query)
        )
        .slice(0, 6)
    : products.slice(0, 3);

  function handleFormSubmit(e) {
    e.preventDefault();
    onSearchSubmit?.(searchQuery);
    onClose();
  }

  return (
    <div
      className="search-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Поиск по Setup_Builder"
      onClick={onClose}
    >
      <div
        className="search-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="search-modal__top">
          <h2 className="search-modal__title">Поиск по Setup_Builder</h2>
          <button
            type="button"
            className="search-modal__close"
            onClick={onClose}
            aria-label="Закрыть поиск"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="search-modal__form">
          <input
            ref={inputRef}
            type="search"
            className="search-modal__input"
            placeholder="Товар, категория, доставка, адрес..."
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
          />
        </form>

        <p className="search-modal__hint">
          {query ? 'Результаты поиска' : 'Быстрые ссылки'}
        </p>

        <div className="search-modal__results">
          {matchedSections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className="search-modal__item"
              onClick={() => {
                onNavigate?.(sec.id);
                onClose();
              }}
            >
              <div className="search-modal__item-main">
                <strong className="search-modal__item-title">{sec.title}</strong>
                <span className="search-modal__item-sub">{sec.subtitle}</span>
              </div>
              <span className="search-modal__badge">Раздел</span>
            </button>
          ))}

          {matchedProducts.map((item) => (
            <button
              key={item.id}
              type="button"
              className="search-modal__item"
              onClick={() => {
                onSelectProduct?.(item.id);
                onClose();
              }}
            >
              <div className="search-modal__item-main">
                <strong className="search-modal__item-title">{item.title}</strong>
                <span className="search-modal__item-sub">
                  {item.description || item.category} —{' '}
                  {Number(item.price || 0).toLocaleString('ru-RU')} руб.
                </span>
              </div>
              <span className="search-modal__badge">Товар</span>
            </button>
          ))}

          {query &&
            matchedSections.length === 0 &&
            matchedProducts.length === 0 && (
              <p className="search-modal__empty">
                По запросу «{searchQuery.trim()}» ничего не найдено.
              </p>
            )}
        </div>

        {query && matchedProducts.length > 0 && (
          <div className="search-modal__footer">
            <button
              type="button"
              className="button button--primary"
              onClick={() => {
                onSearchSubmit?.(searchQuery);
                onClose();
              }}
            >
              Показать все результаты в каталоге
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchModal;