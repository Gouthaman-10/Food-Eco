import React, { useState, useEffect, useRef } from 'react';
import { FaWifi, FaExclamationTriangle } from 'react-icons/fa';

const NetworkStatus = () => {
  const [online,  setOnline]  = useState(navigator.onLine);
  const [visible, setVisible] = useState(false);
  const prev = useRef(navigator.onLine);

  useEffect(() => {
    const on  = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online',  on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);

  useEffect(() => {
    if (online !== prev.current) {
      prev.current = online;
      setVisible(true);
      const t = setTimeout(() => setVisible(false), 3500);
      return () => clearTimeout(t);
    }
  }, [online]);

  return (
    <div className={`net-banner ${visible ? 'show' : ''} ${online ? 'online' : 'offline'}`}>
      {online
        ? <><FaWifi style={{ fontSize:13 }} /> <span>Back Online</span></>
        : <><FaExclamationTriangle style={{ fontSize:13 }} /> <span>You are Offline</span></>}
      <span className="net-dot" />
    </div>
  );
};

export default NetworkStatus;
