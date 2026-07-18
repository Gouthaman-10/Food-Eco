// ════════════════════════════════════════════════════════════════
//  FoodExpress — Unified API Service
//  All calls auto-attach JWT token. Falls back gracefully
//  when backend is offline (returns null / empty collections).
// ════════════════════════════════════════════════════════════════

const BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

// ── Token helpers ──────────────────────────────────────────────
export const tokenHelpers = {
  get:    ()      => localStorage.getItem('fe_token'),
  set:    (t)     => localStorage.setItem('fe_token', t),
  remove: ()      => localStorage.removeItem('fe_token'),
  isSet:  ()      => !!localStorage.getItem('fe_token'),
};

// ── Core fetch wrapper ─────────────────────────────────────────
async function apiFetch(path, options = {}) {
  const token = tokenHelpers.get();
  const headers = {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers,
    signal: options.signal || AbortSignal.timeout(8000),
  });

  // Token expired / unauthorised → clear and force re-login
  if (res.status === 401) {
    tokenHelpers.remove();
    window.dispatchEvent(new Event('fe:unauthorized'));
  }

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = json?.message || `HTTP ${res.status}`;
    const err  = new Error(msg);
    err.status = res.status;
    err.data   = json;
    throw err;
  }
  return json;   // ApiResponse<T>
}

// ─────────────────────────────────────────────────────────────
//  AUTH
// ─────────────────────────────────────────────────────────────
export const authAPI = {
  health: () =>
    apiFetch('/health').catch(() => null),

  signup: (name, email, password, phone, address) =>
    apiFetch('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, phone, address }),
    }),

  login: (email, password) =>
    apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  getProfile: () =>
    apiFetch('/auth/profile'),

  updateProfile: (data) =>
    apiFetch('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// ─────────────────────────────────────────────────────────────
//  FOODS
// ─────────────────────────────────────────────────────────────
export const foodAPI = {
  getAll:           ()          => apiFetch('/foods'),
  getByCategory:    (cat)       => apiFetch(`/foods/category/${cat}`),
  search:           (q)         => apiFetch(`/foods/search?q=${encodeURIComponent(q)}`),
  getById:          (id)        => apiFetch(`/foods/${id}`),
  add:              (data)      => apiFetch('/foods', { method: 'POST', body: JSON.stringify(data) }),
  update:           (id, data)  => apiFetch(`/foods/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete:           (id)        => apiFetch(`/foods/${id}`, { method: 'DELETE' }),
};

// ─────────────────────────────────────────────────────────────
//  ORDERS
// ─────────────────────────────────────────────────────────────
export const orderAPI = {
  place: (payload)        => apiFetch('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  getAll: ()              => apiFetch('/orders'),
  track: (trackingId)     => apiFetch(`/orders/track/${trackingId}`),
};

// ─────────────────────────────────────────────────────────────
//  CART
// ─────────────────────────────────────────────────────────────
export const cartAPI = {
  get:        ()              => apiFetch('/cart'),
  add:        (item)          => apiFetch('/cart/add', { method: 'POST', body: JSON.stringify(item) }),
  setQty:     (itemId, qty)   => apiFetch(`/cart/item/${itemId}?quantity=${qty}`, { method: 'PATCH' }),
  clear:      ()              => apiFetch('/cart/clear', { method: 'DELETE' }),
};

// ─────────────────────────────────────────────────────────────
//  FAVORITES
// ─────────────────────────────────────────────────────────────
export const favoriteAPI = {
  getAll:  ()         => apiFetch('/favorites'),
  add:     (payload)  => apiFetch('/favorites', { method: 'POST', body: JSON.stringify(payload) }),
  remove:  (foodId)   => apiFetch(`/favorites/${foodId}`, { method: 'DELETE' }),
  check:   (foodId)   => apiFetch(`/favorites/check/${foodId}`),
};

// ─────────────────────────────────────────────────────────────
//  LOYALTY
// ─────────────────────────────────────────────────────────────
export const loyaltyAPI = {
  getHistory: ()  => apiFetch('/loyalty/history'),
  getSummary: ()  => apiFetch('/loyalty/summary'),
};

// ─────────────────────────────────────────────────────────────
//  REVIEWS
// ─────────────────────────────────────────────────────────────
export const reviewAPI = {
  add:        (data)    => apiFetch('/reviews', { method: 'POST', body: JSON.stringify(data) }),
  byFood:     (foodId)  => apiFetch(`/reviews/food/${foodId}`),
  summary:    (foodId)  => apiFetch(`/reviews/food/${foodId}/summary`),
  myReviews:  ()        => apiFetch('/reviews/my'),
  helpful:    (id)      => apiFetch(`/reviews/${id}/helpful`, { method: 'POST' }),
  delete:     (id)      => apiFetch(`/reviews/${id}`, { method: 'DELETE' }),
};

// ─────────────────────────────────────────────────────────────
//  NOTIFICATIONS
// ─────────────────────────────────────────────────────────────
export const notificationAPI = {
  getAll:       ()    => apiFetch('/notifications'),
  unreadCount:  ()    => apiFetch('/notifications/unread-count'),
  markAllRead:  ()    => apiFetch('/notifications/mark-all-read', { method: 'PATCH' }),
  markRead:     (id)  => apiFetch(`/notifications/${id}/read`, { method: 'PATCH' }),
};

// ─────────────────────────────────────────────────────────────
//  CONTACT
// ─────────────────────────────────────────────────────────────
export const contactAPI = {
  send: (data) => apiFetch('/contact', { method: 'POST', body: JSON.stringify(data) }),
};
