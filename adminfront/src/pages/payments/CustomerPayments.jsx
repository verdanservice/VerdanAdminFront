import React, { useState, useEffect } from 'react';
import CrudPage from '../../components/common/CrudPage';
import * as Yup from 'yup';
import customerService from '../../services/customer.service';

export const CustomerPayments = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    customerService.getCustomers().then(res => {
      if (res.data && res.data.success && res.data.data) {
        const list = res.data.data.map(c => `${c.firstName || ''} ${c.lastName || ''}`.trim());
        setCustomers(list);
      }
    }).catch(() => {});
  }, []);

  const fields = [
    { name: 'id', label: 'Transaction ID', type: 'text', validation: Yup.string().required('Required') },
    {
      name: 'customer',
      label: 'Customer Name',
      type: 'select',
      options: customers.map(name => ({ value: name, label: name })),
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
      initialData={[]}
      fields={fields}
      searchPlaceholder="Search client payments..."
    />
  );
};

export default CustomerPayments;
