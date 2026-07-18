import React, { useState } from 'react';
import { FaTimes, FaTrash, FaShoppingCart, FaGift, FaTag, FaPen, FaStar } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import LoyaltyPanel from '../features/LoyaltyPanel';

const CartModal = ({ isOpen, onClose, onCheckout }) => {
  const { cart, subtotal, total, deliveryFee, updateQuantity, removeFromCart } = useCart();
  const { isGuest, user } = useAuth();
  const [pointsToRedeem, setPointsToRedeem] = useState(0);
  const [showLoyalty, setShowLoyalty] = useState(false);

  if (!isOpen) return null;

  const discount = pointsToRedeem / 100;
  const finalTotal = Math.max(0, total - discount);

  const handleCheckout = () => onCheckout(pointsToRedeem);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex justify-between items-center p-4 md:p-6 border-b border-gray-200">
          <h2 className="text-xl md:text-2xl font-bold text-main">Your Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FaTimes className="text-xl" />
          </button>
        </div>

        <div className="p-4 md:p-6 overflow-y-auto max-h-[65vh]">
          {cart.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <FaShoppingCart className="text-4xl mx-auto mb-4" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              {/* Cart items */}
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.customInstructions}`}
                       className="flex items-center gap-4 p-3 rounded-lg"
                       style={{ background: 'var(--bg-base)' }}>
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div className="flex-1">
                      <h4 className="font-medium text-main text-sm">{item.name}</h4>
                      <p className="text-primary font-bold text-sm">${item.price.toFixed(2)}</p>
                      {item.customInstructions && (
                        <p className="text-xs text-sub mt-1 flex items-center gap-1"><FaPen style={{fontSize:9}} /> {item.customInstructions.substring(0, 30)}…</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, -1, item.customInstructions)}
                              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 font-bold">
                        −
                      </button>
                      <span className="w-6 text-center font-bold text-sm text-main">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1, item.customInstructions)}
                              className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center hover:opacity-90 font-bold">
                        +
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.id, item.customInstructions)}
                            className="text-red-400 hover:text-red-600 transition">
                      <FaTrash className="text-sm" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Loyalty Points section */}
              {!isGuest && (user?.loyaltyPoints || 0) > 0 && (
                <div className="mt-4">
                  <button
                    onClick={() => setShowLoyalty(!showLoyalty)}
                    className="w-full flex items-center justify-between p-3 rounded-xl border border-dashed text-sm font-semibold text-primary transition hover:bg-primary-light"
                    style={{ borderColor: 'var(--primary)' }}
                  >
                    <span className="flex items-center gap-2">
                      <FaGift /> Use Loyalty Points ({user.loyaltyPoints} pts)
                    </span>
                    <span className="text-xs text-sub">{showLoyalty ? '▲ Hide' : '▼ Show'}</span>
                  </button>

                  {showLoyalty && (
                    <div className="mt-3">
                      <LoyaltyPanel
                        pointsToRedeem={pointsToRedeem}
                        setPointsToRedeem={setPointsToRedeem}
                        maxPoints={subtotal + deliveryFee}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Totals */}
              <div className="mt-6 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm text-sub">
                    <span>Subtotal</span>
                    <span className="font-semibold text-main">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-sub">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-main">${deliveryFee.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span className="flex items-center gap-1"><FaTag className="text-xs" /> Loyalty Discount</span>
                      <span className="font-bold">−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
                    <span className="font-bold text-main text-lg">Total</span>
                    <span className="font-bold text-primary text-xl">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {!isGuest && (
                  <p className="text-xs text-sub text-center mb-3">
                    <FaStar style={{fontSize:11, color:"var(--primary)", marginRight:4}} /> You'll earn <strong className="text-primary">10 loyalty points</strong> on this order!
                  </p>
                )}

                <button
                  onClick={handleCheckout}
                  className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:opacity-90 transition shadow-lg active:scale-95"
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartModal;
