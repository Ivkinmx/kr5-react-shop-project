import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ReviewsPage from './pages/ReviewsPage';
import ContactsPage from './pages/ContactsPage';
import CartPage from './pages/CartPage';
import AccountPage from './pages/AccountPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import ToastContainer from './components/ToastContainer';
import SearchModal from './components/SearchModal';
import { fetchProducts } from './api/productsApi';

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const DEFAULT_REVIEWS = [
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
];

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [error, setError] = useState('');

  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [theme, setTheme] = useState('dark');

  const [users, setUsers] = useState(() => readStorage('shop_users', []));
  const [currentUser, setCurrentUser] = useState(() =>
    readStorage('shop_current_user', null)
  );
  const [orders, setOrders] = useState(() => readStorage('shop_orders', []));
  const [reviews, setReviews] = useState(() =>
    readStorage('shop_reviews', DEFAULT_REVIEWS)
  );
  const [compareIds, setCompareIds] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('shop_users', JSON.stringify(users));
  }, [users]);

useEffect(() => {
  function handleShortcut(e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setIsSearchOpen((prev) => !prev);
    }
  }
  window.addEventListener('keydown', handleShortcut);
  return () => window.removeEventListener('keydown', handleShortcut);
}, []);

  useEffect(() => {
  const PAGE_TITLES = {
    home: 'Главная',
    catalog: 'Каталог',
    reviews: 'Отзывы',
    contacts: 'О нас и контакты',
    cart: 'Корзина',
    account: 'Личный кабинет',
  };

  if (currentPage === 'product') {
    const currentProduct = products.find(
      (item) => String(item.id) === String(selectedProductId)
    );
    document.title = currentProduct
      ? `Setup_Builder — ${currentProduct.title}`
      : 'Setup_Builder — Товар';
    return;
  }

  const pageLabel = PAGE_TITLES[currentPage] || 'Главная';
  document.title = `Setup_Builder — ${pageLabel}`;
}, [currentPage, selectedProductId, products]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('shop_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('shop_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('shop_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('shop_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setIsLoading(true);
        const data = await fetchProducts();
        if (active) {
          setProducts(Array.isArray(data) ? data : []);
          setError('');
        }
      } catch (err) {
        if (active) {
          setError(err?.message || 'Не удалось загрузить каталог товаров.');
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  function dismissToast(id) {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }

  function showToast(message, type = 'info') {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  }

  function handleAddToCart(product) {
    if (!product || !product.id) return;

    setCart((prev) => {
      const safePrev = Array.isArray(prev)
        ? prev.filter((entry) => entry && entry.product && entry.product.id)
        : [];
      const existing = safePrev.find((entry) => entry.product.id === product.id);

      if (existing) {
        return safePrev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, qty: (Number(entry.qty) || 1) + 1 }
            : entry
        );
      }

      return [...safePrev, { product, qty: 1 }];
    });

    showToast(`«${product.title}» добавлен в корзину`, 'success');
  }

  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() =>
  readStorage('shop_recently_viewed', [])
);

function handleClearRecentlyViewed() {
  setRecentlyViewedIds([]);
}


useEffect(() => {
  localStorage.setItem(
    'shop_recently_viewed',
    JSON.stringify(recentlyViewedIds)
  );
}, [recentlyViewedIds]);

function handleSelectProduct(productId) {
  setSelectedProductId(productId);
  setRecentlyViewedIds((prev) => {
    const filtered = Array.isArray(prev)
      ? prev.filter((id) => String(id) !== String(productId))
      : [];
    return [productId, ...filtered].slice(0, 4);
  });
  setCurrentPage('product');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

  function handleSearchSubmit(queryText) {
    setSearchQuery(queryText);
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleRemoveItem(productId) {
    setCart((prev) => prev.filter((entry) => entry.product.id !== productId));
  }

  function handleUpdateQty(productId, nextQty) {
    if (nextQty <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((entry) =>
        entry.product.id === productId ? { ...entry, qty: nextQty } : entry
      )
    );
  }

  function handleAddReview(newReview) {
    setReviews((prev) => [newReview, ...prev]);
    showToast('Отзыв опубликован', 'success');
  }

  function handleClearCart() {
    setCart([]);
  }

  function handleToggleFavorite(productId) {
    const exists = favorites.includes(productId);
    setFavorites((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    showToast(
      exists ? 'Товар убран из избранного' : 'Товар добавлен в избранное',
      'info'
    );
  }

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function handleRegister({ name, email, phone, password }) {
    const exists = users.some((u) => u.email === email);
    if (exists) {
      return {
        ok: false,
        message: 'Пользователь с таким e-mail уже зарегистрирован.',
      };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      phone,
      password,
      address: '',
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { ok: true, user: newUser };
  }

  function handleLogin({ email, password }) {
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) {
      return { ok: false, message: 'Неверный e-mail или пароль.' };
    }
    setCurrentUser(found);
    return { ok: true, user: found };
  }

  function handleUpdateProfile(updatedFields) {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? updatedUser : u))
    );
  }

  function handleLogout() {
    setCurrentUser(null);
  }

  function handleToggleCompare(productId) {
    const exists = compareIds.includes(productId);
    setCompareIds((prev) => {
      if (exists) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), productId];
      }
      return [...prev, productId];
    });
    showToast(
      exists ? 'Товар убран из сравнения' : 'Товар добавлен к сравнению',
      'info'
    );
  }

  function handleClearCompare() {
    setCompareIds([]);
  }

  function handleOrderCreated(orderData) {
    const newOrder = {
      id: Date.now().toString().slice(-6),
      date: new Date().toLocaleDateString('ru-RU'),
      status: 'Принят в обработку',
      userEmail: currentUser?.email || orderData?.email || '',
      items: cart.map(({ product, qty }) => ({
        id: product.id,
        title: product.title,
        price: product.price,
        qty,
      })),
      totalPrice: cart.reduce(
        (sum, entry) => sum + entry.product.price * entry.qty,
        0
      ),
    };
    setOrders((prev) => [newOrder, ...prev]);
  }

  const cartCount = cart.reduce((sum, entry) => sum + entry.qty, 0);
  const userOrders = orders.filter(
    (order) => !currentUser || order.userEmail === currentUser.email
  );

  return (
    <>
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        cartCount={cartCount}
        favoritesCount={favorites.length}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        user={currentUser}
        products={products}
        onOpenSearch={() => setIsSearchOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onSelectProduct={handleSelectProduct}
      />

      <main className="main-content">
        {currentPage === 'home' && (
          <HomePage
            products={products}
            reviews={reviews}
            onNavigate={setCurrentPage}
            onAddToCart={handleAddToCart}
          />
        )}

{currentPage === 'product' && (
  <ProductDetailsPage
    product={
      products.find(
        (item) => String(item.id) === String(selectedProductId)
      ) || null
    }
    allProducts={products}
    favorites={favorites}
    compareIds={compareIds}
    recentlyViewedIds={recentlyViewedIds}
    onClearRecentlyViewed={handleClearRecentlyViewed}
    onToggleCompare={handleToggleCompare}
    onToggleFavorite={handleToggleFavorite}
    onAddToCart={handleAddToCart}
    onSelectProduct={handleSelectProduct}
    onNavigate={setCurrentPage}
  />
)}
{currentPage === 'catalog' && (
  <CatalogPage
    products={products}
    searchQuery={searchQuery}
    onSearchChange={setSearchQuery}
    onClearSearch={() => setSearchQuery('')}
    onSelectProduct={handleSelectProduct}
    compareIds={compareIds}
    recentlyViewedIds={recentlyViewedIds}
    onClearRecentlyViewed={handleClearRecentlyViewed}
    onToggleCompare={handleToggleCompare}
    onClearCompare={handleClearCompare}
    isLoading={isLoading}
    error={error}
    favorites={favorites}
    onToggleFavorite={handleToggleFavorite}
    onAddToCart={handleAddToCart}
    onNavigate={setCurrentPage}
  />
)}

<SearchModal
  isOpen={isSearchOpen}
  onClose={() => setIsSearchOpen(false)}
  products={products}
  searchQuery={searchQuery}
  onSearchChange={setSearchQuery}
  onSearchSubmit={handleSearchSubmit}
  onSelectProduct={handleSelectProduct}
  onNavigate={setCurrentPage}
/>  

        {currentPage === 'reviews' && (
          <ReviewsPage
            products={products}
            user={currentUser}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'contacts' && (
          <ContactsPage onNavigate={setCurrentPage} />
        )}

        {currentPage === 'cart' && (
          <CartPage
            cart={cart}
            user={currentUser}
            onRemoveItem={handleRemoveItem}
            onUpdateQty={handleUpdateQty}
            onClearCart={handleClearCart}
            onOrderCreated={handleOrderCreated}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'account' && (
          <AccountPage
            user={currentUser}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onUpdateProfile={handleUpdateProfile}
            onLogout={handleLogout}
            orders={userOrders}
            favorites={favorites}
            products={products}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onNavigate={setCurrentPage}
          />
        )}
      </main>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <Footer onNavigate={setCurrentPage} cartCount={cartCount} />
    </>
  );
}

export default App;
