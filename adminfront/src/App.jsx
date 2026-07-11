import React, { useEffect } from 'react';
import Providers from './app/providers';
import AppRouter from './app/router';

function App() {
  useEffect(() => {
    // Clean up old local storage dummy data from previous sessions
    const keys = [
      'verdan_crud_customer',
      'verdan_crud_worker',
      'verdan_crud_booking',
      'verdan_crud_payout',
      'verdan_crud_transaction',
      'verdan_crud_refund_claim',
      'verdan_crud_banner',
      'verdan_crud_coupon',
      'verdan_crud_notification',
      'verdan_crud_distance_range'
    ];
    keys.forEach(k => {
      const data = localStorage.getItem(k);
      if (data) {
        try {
          const parsed = JSON.parse(data);
          if (Array.isArray(parsed)) {
            const hasDummy = parsed.some(item =>
              item.name === 'Sarah Connor' ||
              item.name === 'John Doe' ||
              item.customer === 'Sarah Connor' ||
              item.worker === 'John Doe' ||
              item.customer === 'Clark Kent' ||
              item.id === 'PAY-801' ||
              item.id === 'TXN-401' ||
              item.id === 'TXN-405' ||
              item.code === 'WELCOME50' ||
              item.title === 'Summer Plumbing Offer'
            );
            if (hasDummy) {
              localStorage.removeItem(k);
            }
          }
        } catch (e) {
          localStorage.removeItem(k);
        }
      }
    });
  }, []);

  return (
    <Providers>
      <AppRouter />
    </Providers>
  );
}

export default App;
