import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { DUMMY_CUSTOMER_PAYMENTS, DUMMY_CUSTOMERS } from '../../data/dummyData';
import * as Yup from 'yup';

export const Refunds = () => {
  const fields = [
    { name: 'id', label: 'Transaction ID', type: 'text', validation: Yup.string().required('Required') },
    {
      name: 'customer',
      label: 'Customer Name',
      type: 'select',
      options: DUMMY_CUSTOMERS.map(c => ({ value: c.name, label: c.name })),
      validation: Yup.string().required('Required'),
    },
    { name: 'bookingId', label: 'Booking ID', type: 'text', validation: Yup.string().required('Required') },
    { name: 'amount', label: 'Refund Amount', type: 'text', validation: Yup.string().required('Required') },
    { name: 'gateway', label: 'Gateway Mode', type: 'text', defaultValue: 'Refunded', validation: Yup.string().required('Required') },
    { name: 'date', label: 'Refund Date', type: 'text', defaultValue: '2026-06-28', validation: Yup.string().required('Required') },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: [{ value: 'Refunded', label: 'Refunded' }],
      defaultValue: 'Refunded',
      validation: Yup.string().required('Required'),
    },
  ];

  const refundData = DUMMY_CUSTOMER_PAYMENTS.filter(p => p.status === 'Refunded');

  return (
    <CrudPage
      title="Client Refunds Ledger"
      entityName="Refund Claim"
      initialData={refundData}
      fields={fields}
      searchPlaceholder="Search refund logs..."
    />
  );
};

export default Refunds;
