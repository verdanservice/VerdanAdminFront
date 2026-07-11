import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { DUMMY_BOOKINGS, DUMMY_CUSTOMERS, DUMMY_WORKERS } from '../../data/dummyData';
import * as Yup from 'yup';

export const AllBookings = () => {
  const fields = [
    { name: 'id', label: 'Booking ID', type: 'text', placeholder: 'e.g. BK-9928', validation: Yup.string().required('Booking ID is required') },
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
    { name: 'service', label: 'Service Detail', type: 'text', placeholder: 'e.g. Electrician (Wiring Repair)', validation: Yup.string().required('Service is required') },
    { name: 'amount', label: 'Amount Charged', type: 'text', placeholder: 'e.g. ₹45.00', validation: Yup.string().required('Amount is required') },
    { name: 'date', label: 'Booking Date', type: 'text', placeholder: 'YYYY-MM-DD', defaultValue: '2026-06-28', validation: Yup.string().required('Date is required') },
    {
      name: 'status',
      label: 'Booking Status',
      type: 'select',
      options: [
        { value: 'Pending', label: 'Pending' },
        { value: 'Accepted', label: 'Accepted' },
        { value: 'Ongoing', label: 'Ongoing' },
        { value: 'Completed', label: 'Completed' },
        { value: 'Cancelled', label: 'Cancelled' },
        { value: 'Reschedule', label: 'Reschedule' },
      ],
      defaultValue: 'Pending',
      validation: Yup.string().required('Status is required'),
    },
  ];

  return (
    <CrudPage
      title="All Bookings"
      entityName="Booking"
      initialData={DUMMY_BOOKINGS}
      fields={fields}
      searchPlaceholder="Search all bookings..."
    />
  );
};

export default AllBookings;
