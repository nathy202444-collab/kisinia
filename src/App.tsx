import { useEffect, useMemo, useState } from 'react';
import { BasketDrawer } from './components/BasketDrawer';
import { DishModal } from './components/DishModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { INITIAL_MENU_ITEMS, KISINIA_IMAGES } from './data/kisiniaData';
import { Language } from './i18n/translations';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LocationsPage } from './pages/LocationsPage';
import { MenuPage } from './pages/MenuPage';
import { OrderPage } from './pages/OrderPage';
import { StoryPage } from './pages/StoryPage';
import {
  BasketItem,
  BranchId,
  CategoryId,
  MenuItem,
  OrderRecord,
  PageRoute,
  ReservationRecord,
} from './types';

const STORAGE_KEYS = {
  basket: 'kisinia_basket_v1',
  menu: 'kisinia_menu_v1',
  orders: 'kisinia_orders_v1',
  reservations: 'kisinia_reservations_v1',
  language: 'kisinia_lang_v1',
};

const DEFAULT_BASKET: BasketItem[] = [
  {
    id: 'kisinia-family-platter',
    name: 'Kisinia Family Platter',
    price: 68000,
    image: KISINIA_IMAGES.platterMain,
    servingInfo: 'Serves 4–5 · Sample dish',
    qty: 1,
  },
  {
    id: 'dar-beef-pilau-special',
    name: 'Dar Beef Pilau Special',
    price: 18000,
    image: KISINIA_IMAGES.pilau,
    servingInfo: 'Single plate · Sample dish',
    qty: 1,
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedBranch, setSelectedBranch] = useState<BranchId>('mlimani');
  const [language, setLanguage] = useState<Language>(() => {
    const saved = loadFromStorage<string>(STORAGE_KEYS.language, 'en');
    return saved === 'sw' ? 'sw' : 'en';
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() =>
    loadFromStorage<MenuItem[]>(STORAGE_KEYS.menu, INITIAL_MENU_ITEMS)
  );
  const [basket, setBasket] = useState<BasketItem[]>(() =>
    loadFromStorage<BasketItem[]>(STORAGE_KEYS.basket, DEFAULT_BASKET)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    loadFromStorage<ReservationRecord[]>(STORAGE_KEYS.reservations, [])
  );

  const [activeModalDish, setActiveModalDish] = useState<MenuItem | null>(null);
  const [basketDrawerOpen, setBasketDrawerOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEYS.language, JSON.stringify(language));
    } catch {
      // ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.menu, JSON.stringify(menuItems));
    } catch {
      // ignore storage quota errors
    }
  }, [menuItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.basket, JSON.stringify(basket));
    } catch {
      // ignore storage quota errors
    }
  }, [basket]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(reservations));
    } catch {
      // ignore storage quota errors
    }
  }, [reservations]);

  const basketCount = useMemo(
    () => basket.reduce((sum, item) => sum + item.qty, 0),
    [basket]
  );

  const handleNavigate = (
    page: PageRoute,
    options?: { category?: CategoryId | string; branch?: BranchId; anchor?: string }
  ) => {
    setCurrentPage(page);
    if (options?.category) {
      setSelectedCategory(options.category as CategoryId);
    } else if (page === 'menu' && !options?.category) {
      setSelectedCategory('all');
    }
    if (options?.branch) {
      setSelectedBranch(options.branch);
    }

    if (options?.anchor) {
      window.setTimeout(() => {
        const el = document.getElementById(options.anchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToBasket = (dish: MenuItem, qty: number, notes: string) => {
    setBasket((prev) => {
      const idx = prev.findIndex(
        (item) => item.id === dish.id && (item.notes || '') === notes
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [
        ...prev,
        {
          id: dish.id,
          name: dish.name,
          price: dish.price,
          image: dish.image,
          servingInfo: dish.servingInfo,
          qty,
          notes: notes || undefined,
        },
      ];
    });
    setBasketDrawerOpen(true);
  };

  const handleQuickAdd = (dish: MenuItem) => {
    setBasket((prev) => {
      const idx = prev.findIndex((item) => item.id === dish.id && !item.notes);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          id: dish.id,
          name: dish.name,
          price: dish.price,
          image: dish.image,
          servingInfo: dish.servingInfo,
          qty: 1,
        },
      ];
    });
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setBasket((prev) => {
      const next = [...prev];
      const updated = next[index].qty + delta;
      if (updated <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...next[index], qty: updated };
      }
      return next;
    });
  };

  const handlePlaceOrder = (
    orderInput: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>
  ): OrderRecord => {
    const newOrder: OrderRecord = {
      ...orderInput,
      id: `KSN-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'Pending',
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const handleCreateReservation = (
    resInput: Omit<ReservationRecord, 'id' | 'createdAt'>
  ): ReservationRecord => {
    const newRes: ReservationRecord = {
      ...resInput,
      id: `TBL-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    setReservations((prev) => [newRes, ...prev]);
    return newRes;
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Header
        currentPage={currentPage}
        basketCount={basketCount}
        language={language}
        onChangeLanguage={setLanguage}
        onNavigate={handleNavigate}
        onOpenBasket={() => setBasketDrawerOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            menuItems={menuItems}
            language={language}
            onNavigate={handleNavigate}
            onOpenDishModal={setActiveModalDish}
          />
        )}

        {currentPage === 'menu' && (
          <MenuPage
            menuItems={menuItems}
            language={language}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenDishModal={setActiveModalDish}
            onQuickAdd={handleQuickAdd}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'story' && (
          <StoryPage language={language} onNavigate={handleNavigate} />
        )}

        {currentPage === 'gallery' && (
          <GalleryPage language={language} onNavigate={handleNavigate} />
        )}

        {currentPage === 'locations' && (
          <LocationsPage
            language={language}
            selectedBranch={selectedBranch}
            onSelectBranch={setSelectedBranch}
            onNavigate={handleNavigate}
            onCreateReservation={handleCreateReservation}
          />
        )}

        {currentPage === 'order' && (
          <OrderPage
            basket={basket}
            menuItems={menuItems}
            language={language}
            selectedBranch={selectedBranch}
            onSelectBranch={setSelectedBranch}
            onUpdateQty={handleUpdateQty}
            onQuickAdd={handleQuickAdd}
            onClearBasket={() => setBasket([])}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'admin' && (
          <AdminPortalPage
            menuItems={menuItems}
            orders={orders}
            reservations={reservations}
            language={language}
            onToggleAvailable={(id) =>
              setMenuItems((prev) =>
                prev.map((m) =>
                  m.id === id ? { ...m, availableToday: !m.availableToday } : m
                )
              )
            }
            onToggleSpecial={(id) =>
              setMenuItems((prev) =>
                prev.map((m) =>
                  m.id === id ? { ...m, isSpecial: !m.isSpecial } : m
                )
              )
            }
            onUpdatePrice={(id, newPrice) =>
              setMenuItems((prev) =>
                prev.map((m) => (m.id === id ? { ...m, price: newPrice } : m))
              )
            }
            onAddMenuItem={(item) =>
              setMenuItems((prev) => [
                ...prev,
                { ...item, id: `custom-${Date.now()}` },
              ])
            }
            onUpdateOrderStatus={(orderId, status) =>
              setOrders((prev) =>
                prev.map((o) => (o.id === orderId ? { ...o, status } : o))
              )
            }
            onResetMenu={() => setMenuItems(INITIAL_MENU_ITEMS)}
          />
        )}
      </main>

      <Footer
        language={language}
        onChangeLanguage={setLanguage}
        onNavigate={handleNavigate}
      />

      <DishModal
        dish={activeModalDish}
        language={language}
        onClose={() => setActiveModalDish(null)}
        onAddToBasket={handleAddToBasket}
      />

      <BasketDrawer
        open={basketDrawerOpen}
        items={basket}
        language={language}
        onClose={() => setBasketDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onContinueToOrder={() => handleNavigate('order')}
        onBrowseMenu={() => handleNavigate('menu')}
      />
    </div>
  );
}
