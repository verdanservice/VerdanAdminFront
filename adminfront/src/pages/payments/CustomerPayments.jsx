import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { DUMMY_CUSTOMER_PAYMENTS, DUMMY_CUSTOMERS } from '../../data/dummyData';
import * as Yup from 'yup';

export const CustomerPayments = () => {
  const fields = [
    { name: 'id', label: 'Transaction ID', type: 'text', validation: Yup.string().required('Required') },
    {
      name: 'customer',
      label: 'Customer Name',
      type: 'select',
      options: DUMMY_CUSTOMERS.map(c => ({ value: c.name, label: c.name })),
      validation: Yup.string().required('Customer name is required'),
    },
    { name: 'bookingId', label: 'Booking ID', type: 'text', validation: Yup.string().required('Required') },
    { name: 'amount', label: 'Amount Paid', type: 'text', validation: Yup.string().required('Required') },
    { name: 'gateway', label: 'Payment Gateway', type: 'text', validation: Yup.string().required('Required') },
    { name: 'date', label: 'Date', type: 'text', defaultValue: '2026-06-28', validation: Yup.string().required('Required') },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'Paid', label: 'Paid' },
        { value: 'Pending', label: 'Pending' },
        { value: 'Refunded', label: 'Refunded' },
      ],
      defaultValue: 'Paid',
      validation: Yup.string().required('Required'),
    },
  ];

  return (
    <CrudPage
      title="Customer Payments Ledger"
      entityName="Transaction"
      initialData={DUMMY_CUSTOMER_PAYMENTS}
      fields={fields}
      searchPlaceholder="Search client payments..."
    />
  );
};

export default CustomerPayments;
