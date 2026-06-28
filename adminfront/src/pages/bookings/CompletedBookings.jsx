import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { DUMMY_BOOKINGS, DUMMY_CUSTOMERS, DUMMY_WORKERS } from '../../data/dummyData';
import * as Yup from 'yup';

export const CompletedBookings = () => {
  const fields = [
    { name: 'id', label: 'Booking ID', type: 'text', validation: Yup.string().required('Booking ID is required') },
    {
      name: 'customer',
      label: 'Customer Name',
      type: 'select',
      options: DUMMY_CUSTOMERS.map(c => ({ value: c.name, label: c.name })),
      validation: Yup.string().required('Customer is required'),
    },
    {
      name: 'worker',
      label: 'Assigned Partner',
      type: 'select',
      options: DUMMY_WORKERS.map(w => ({ value: w.name, label: w.name })),
      validation: Yup.string().required('Worker is required'),
    },
    { name: 'service', label: 'Service Detail', type: 'text', validation: Yup.string().required('Service is required') },
    { name: 'amount', label: 'Amount', type: 'text', validation: Yup.string().required('Amount is required') },
    { name: 'date', label: 'Booking Date', type: 'text', defaultValue: '2026-06-28', validation: Yup.string().required('Date is required') },
    {
      name: 'status',
      label: 'Booking Status',
      type: 'select',
      options: [{ value: 'Completed', label: 'Completed' }],
      defaultValue: 'Completed',
      validation: Yup.string().required('Status is required'),
    },
  ];

  const completedData = DUMMY_BOOKINGS.filter(b => b.status === 'Completed');

  return (
    <CrudPage
      title="Completed Bookings"
      entityName="Booking"
      initialData={completedData}
      fields={fields}
      searchPlaceholder="Search completed bookings..."
    />
  );
};

export default CompletedBookings;
