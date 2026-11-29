import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { Book, CartItem, DemoUser, Order, SavedAddress } from '../types';
import { books, getBookById } from '../data/books';
import { authors } from '../data/authors';

interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartSavings: number;
  addToCart: (bookId: string, quantity?: number) => void;
  removeFromCart: (bookId: string) => void;
  updateCartQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (bookId: string) => void;
  isInWishlist: (bookId: string) => boolean;

  // Recently Viewed
  recentlyViewedIds: string[];
  markBookViewed: (bookId: string) => void;

  // Search History
  searchHistory: string[];
  addSearchHistory: (term: string) => void;
  clearSearchHistory: () => void;

  // Quick View Modal
  quickViewBook: Book | null;
  openQuickView: (book: Book) => void;
  closeQuickView: () => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (text: string, tone?: 'success' | 'info' | 'error') => void;

  // Demo Auth & Orders
  user: DemoUser | null;
  loginDemo: (email: string, name?: string) => void;
  registerDemo: (name: string, email: string, phone: string) => void;
  logoutDemo: () => void;
  updateProfile: (updates: Partial<Pick<DemoUser, 'name' | 'phone'>>) => void;
  addSavedAddress: (addr: Omit<SavedAddress, 'id'>) => void;
  removeSavedAddress: (id: string) => void;
  orders: Order[];
  placeDemoOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>) => Order;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  CART: 'boipoka_cart_v1',
  WISHLIST: 'boipoka_wishlist_v1',
  RECENT: 'boipoka_recent_v1',
  SEARCH: 'boipoka_search_v1',
  USER: 'boipoka_user_v1',
  ORDERS: 'boipoka_orders_v1',
};

const DEFAULT_RECENT_IDS = ['bk-01', 'bk-06', 'bk-24', 'bk-35', 'bk-59'];

const DEFAULT_DEMO_ORDERS: Order[] = [
  {
    id: 'ord-demo-1001',
    orderNumber: 'BP-2026-1042',
    createdAt: '২৫ নভেম্বর ২০২৬, বিকাল ৪:৩০',
    status: 'সম্পন্ন',
    customerName: 'তানভীর হাসান (ডেমো)',
    phone: '01711000000',
    email: 'reader@boipoka.demo',
    division: 'ঢাকা',
    district: 'ঢাকা',
    area: 'ধানমন্ডি',
    streetAddress: 'বাসা ২৪, রোড ৯/এ, ধানমন্ডি, ঢাকা-১২০৯',
    paymentMethod: 'Cash on Delivery',
    items: [
      {
        bookId: 'bk-01',
        title: 'প্যারাডক্সিক্যাল সাজিদ',
        authorName: 'আরিফ আজাদ',
        coverImage: '',
        price: 245,
        quantity: 1,
      },
      {
        bookId: 'bk-24',
        title: 'পাইথন দিয়ে প্রোগ্রামিং শেখা',
        authorName: 'তামিম শাহরিয়ার সুবিন',
        coverImage: '',
        price: 320,
        quantity: 1,
      },
    ],
    subtotal: 565,
    discountTotal: 155,
    deliveryCharge: 50,
    grandTotal: 615,
  },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(STORAGE_KEYS.WISHLIST, ['bk-06', 'bk-25']));
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.RECENT, DEFAULT_RECENT_IDS)
  );
  const [searchHistory, setSearchHistory] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.SEARCH, ['হিমু', 'পাইথন', 'সীরাত'])
  );
  const [user, setUser] = useState<DemoUser | null>(() => readStorage(STORAGE_KEYS.USER, null));
  const [orders, setOrders] = useState<Order[]>(() => readStorage(STORAGE_KEYS.ORDERS, DEFAULT_DEMO_ORDERS));
  const [quickViewBook, setQuickViewBook] = useState<Book | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentlyViewedIds));
    } catch {}
  }, [recentlyViewedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SEARCH, JSON.stringify(searchHistory));
    } catch {}
  }, [searchHistory]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  const showToast = useCallback((text: string, tone: 'success' | 'info' | 'error' = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const addToCart = useCallback(
    (bookId: string, quantity = 1) => {
      const book = getBookById(bookId);
      if (!book) return;
      if (book.availability === 'out-of-stock') {
        showToast('দুঃখিত, বইটি বর্তমানে স্টকে নেই।', 'error');
        return;
      }
      setCart((prev) => {
        const existing = prev.find((item) => item.bookId === bookId);
        if (existing) {
          return prev.map((item) =>
            item.bookId === bookId ? { ...item, quantity: Math.min(20, item.quantity + quantity) } : item
          );
        }
        return [...prev, { bookId, quantity }];
      });
      showToast(`"${book.title}" কার্টে যোগ করা হয়েছে।`, 'success');
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (bookId: string) => {
      setCart((prev) => prev.filter((item) => item.bookId !== bookId));
      showToast('বইটি কার্ট থেকে সরানো হয়েছে।', 'info');
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((bookId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) => (item.bookId === bookId ? { ...item, quantity: Math.min(20, quantity) } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (bookId: string) => {
      const book = getBookById(bookId);
      setWishlist((prev) => {
        const exists = prev.includes(bookId);
        if (exists) {
          showToast(book ? `"${book.title}" উইশলিস্ট থেকে সরানো হয়েছে।` : 'উইশলিস্ট থেকে সরানো হয়েছে।', 'info');
          return prev.filter((id) => id !== bookId);
        }
        showToast(book ? `"${book.title}" উইশলিস্টে সংরক্ষিত হয়েছে।` : 'উইশলিস্টে যোগ হয়েছে।', 'success');
        return [bookId, ...prev];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback((bookId: string) => wishlist.includes(bookId), [wishlist]);

  const markBookViewed = useCallback((bookId: string) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== bookId);
      return [bookId, ...filtered].slice(0, 12);
    });
  }, []);

  const addSearchHistory = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setSearchHistory((prev) => [clean, ...prev.filter((t) => t !== clean)].slice(0, 8));
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
  }, []);

  const openQuickView = useCallback((book: Book) => {
    setQuickViewBook(book);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewBook(null);
  }, []);

  const loginDemo = useCallback(
    (email: string, name?: string) => {
      const displayName = name || email.split('@')[0] || 'বইপোকা পাঠক';
      setUser({
        id: 'demo-user-1',
        name: displayName,
        email,
        phone: '01711000000',
        memberSince: 'নভেম্বর ২০২৬',
        addresses: [
          {
            id: 'addr-1',
            label: 'বাসা',
            fullName: displayName,
            phone: '01711000000',
            division: 'ঢাকা',
            district: 'ঢাকা',
            area: 'ধানমন্ডি',
            streetAddress: 'বাসা ২৪, রোড ৯/এ, ধানমন্ডি, ঢাকা-১২০৯',
            isDefault: true,
          },
        ],
      });
      showToast('ডেমো অ্যাকাউন্টে স্বাগতম!', 'success');
    },
    [showToast]
  );

  const registerDemo = useCallback(
    (name: string, email: string, phone: string) => {
      setUser({
        id: `demo-user-${Date.now()}`,
        name,
        email,
        phone,
        memberSince: 'নভেম্বর ২০২৬',
        addresses: [],
      });
      showToast('ডেমো নিবন্ধন সফল হয়েছে!', 'success');
    },
    [showToast]
  );

  const logoutDemo = useCallback(() => {
    setUser(null);
    showToast('সফলভাবে লগআউট সম্পন্ন হয়েছে।', 'info');
  }, [showToast]);

  const updateProfile = useCallback(
    (updates: Partial<Pick<DemoUser, 'name' | 'phone'>>) => {
      setUser((prev) => (prev ? { ...prev, ...updates } : prev));
      showToast('প্রোফাইল তথ্য হালনাগাদ হয়েছে।', 'success');
    },
    [showToast]
  );

  const addSavedAddress = useCallback(
    (addr: Omit<SavedAddress, 'id'>) => {
      setUser((prev) => {
        if (!prev) return prev;
        const newAddr: SavedAddress = { ...addr, id: `addr-${Date.now()}` };
        return { ...prev, addresses: [...prev.addresses, newAddr] };
      });
      showToast('নতুন ঠিকানা সংরক্ষণ করা হয়েছে।', 'success');
    },
    [showToast]
  );

  const removeSavedAddress = useCallback((id: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      return { ...prev, addresses: prev.addresses.filter((a) => a.id !== id) };
    });
  }, []);

  const placeDemoOrder = useCallback(
    (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>): Order => {
      const now = new Date();
      const orderNumber = `BP-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder: Order = {
        ...orderData,
        id: `ord-${Date.now()}`,
        orderNumber,
        createdAt: now.toLocaleDateString('bn-BD', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        status: 'অর্ডার গৃহীত (ডেমো)',
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`ডেমো অর্ডার ${orderNumber} নিশ্চিত হয়েছে!`, 'success');
      return newOrder;
    },
    [showToast]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const { cartSubtotal, cartSavings } = useMemo(() => {
    let subtotal = 0;
    let savings = 0;
    for (const item of cart) {
      const book = books.find((b) => b.id === item.bookId);
      if (book) {
        subtotal += book.price * item.quantity;
        if (book.previousPrice && book.previousPrice > book.price) {
          savings += (book.previousPrice - book.price) * item.quantity;
        }
      }
    }
    return { cartSubtotal: subtotal, cartSavings: savings };
  }, [cart]);

  const value: StoreContextValue = {
    cart,
    cartCount,
    cartSubtotal,
    cartSavings,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    wishlist,
    toggleWishlist,
    isInWishlist,
    recentlyViewedIds,
    markBookViewed,
    searchHistory,
    addSearchHistory,
    clearSearchHistory,
    quickViewBook,
    openQuickView,
    closeQuickView,
    toasts,
    showToast,
    user,
    loginDemo,
    registerDemo,
    logoutDemo,
    updateProfile,
    addSavedAddress,
    removeSavedAddress,
    orders,
    placeDemoOrder,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}

export function getAuthorName(authorId: string): string {
  return authors.find((a) => a.id === authorId)?.name ?? 'অজানা লেখক';
}
