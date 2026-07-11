import React, { useState, useEffect } from 'react';
import CrudPage from '../../components/common/CrudPage';
import * as Yup from 'yup';
import customerService from '../../services/customer.service';

export const Refunds = () => {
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

  return (
    <CrudPage
      title="Client Refunds Ledger"
      entityName="Refund Claim"
      initialData={[]}
      fields={fields}
      searchPlaceholder="Search refund logs..."
      showAddButton={false}
      enableEdit={false}
      enableDelete={false}
    />
  );
};

export default Refunds;
