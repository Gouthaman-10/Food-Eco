import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const OrderHistoryModal = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem('orderHistory')) || [];
    const userOrders = allOrders.filter(order => order.userId === user?.email);
    setOrders(userOrders);
  }, [user]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-2xl font-bold">Order History</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FaTimes className="text-xl" />
          </button>
        </div>
        
        <div className="p-4 max-h-96 overflow-y-auto">
          {orders.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No order history available</p>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">Order #{order.trackingId}</p>
                      <p className="text-sm text-gray-600">{new Date(order.date).toLocaleDateString()}</p>
                      <p className="text-sm">Items: {order.items}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">${order.total?.toFixed(2)}</p>
                      <p className="text-xs text-green-600">Delivered</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderHistoryModal;