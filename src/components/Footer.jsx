import { useState } from 'react';

function Footer({ onNavigate, cartCount }) {
  const [copied, setCopied] = useState(false);
  const phoneNumber = '+7 (800) 555-35-35';

  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <footer className="site-footer" id="contacts">
        <div className="site-footer__inner">
          <div className="site-footer__col">
            <div className="site-footer__brand">Setup_Builder</div>
            <p className="site-footer__desc">
              Интернет-магазин игровых мышей, видеокарт, корпусов и комплектующих для ПК.
              Подбор под задачи и быстрое оформление заказа.
            </p>
            <p className="site-footer__copy">
              &copy; 2026 Setup_Builder. Все права защищены.
            </p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Навигация</h3>
            <ul className="site-footer__nav">
              <li>
                <button
                  type="button"
                  className="site-footer__nav-link"
                  onClick={() => onNavigate('home')}
                >
                  Главная
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer__nav-link"
                  onClick={() => onNavigate('catalog')}
                >
                  Каталог товаров
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer__nav-link"
                  onClick={() => onNavigate('reviews')}
                >
                  Отзывы
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="site-footer__nav-link"
                  onClick={() => onNavigate('contacts')}
                >
                  Контакты
                </button>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Контакты и поддержка</h3>

            <p className="site-footer__contact-row">
              <span>Почта:</span>{' '}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=support@shopproject.ru&su=Вопрос%20по%20заказу"
                target="_blank"
                rel="noopener noreferrer"
              >
                support@shopproject.ru
              </a>
            </p>

            <div className="site-footer__contact-row site-footer__phone-row">
              <span>
                Телефон: <strong id="shop-phone">{phoneNumber}</strong>
              </span>
              <button
                type="button"
                className="button button--secondary site-footer__copy-btn"
                onClick={handleCopyPhone}
              >
                {copied ? 'Скопировано' : 'Копия'}
              </button>
            </div>

            <div className="site-footer__messengers">
              <a
                href="https://t.me/shopproject_support"
                target="_blank"
                rel="noopener noreferrer"
                className="button button--secondary site-footer__social-btn"
              >
                Telegram
              </a>
              <a
                href="https://wa.me/78005553535"
                target="_blank"
                rel="noopener noreferrer"
                className="button button--secondary site-footer__social-btn"
              >
                WhatsApp
              </a>
            </div>

            <button
              type="button"
              className="button button--primary site-footer__cta"
              onClick={() => onNavigate('cart')}
            >
              Перейти в корзину ({cartCount})
            </button>
          </div>
        </div>
      </footer>

      <a href="#" className="scroll-top" title="Наверх" aria-label="Вернуться к началу страницы">
        ↑
      </a>
    </>
  );
}

export default Footer;