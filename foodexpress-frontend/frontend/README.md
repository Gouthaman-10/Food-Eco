# 🍔 FoodExpress Frontend — React.js

## Quick Start
```bash
npm install
npm start
# App runs at http://localhost:3000
```

## Environment
Create `.env` in root:
```
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

## 3 New Features Added
1. **⭐ Review & Rating System** — Rate food items inline on each card, verified purchase badges, helpful votes
2. **🎁 Loyalty Points Redemption** — Earn 10pts/order, redeem in cart for discounts (100pts = $1)
3. **🔔 Notification Center** — Bell icon with unread badge, order lifecycle alerts, 30s auto-refresh

## New Files
- `src/services/api.js` — Axios layer for all backend calls
- `src/components/features/NotificationBell.jsx`
- `src/components/features/ReviewSection.jsx`
- `src/components/features/LoyaltyPanel.jsx`

## Modified Files (minimal changes)
- `src/context/AuthContext.jsx` — Uses backend APIs for login/signup
- `src/components/cart/CartModal.jsx` — Loyalty panel + discount display
- `src/components/home/FoodCard.jsx` — Toggle to show ReviewSection
- `src/App.jsx` — Async checkout with backend order API
- `src/components/auth/LoginModal.jsx` — Async auth calls
