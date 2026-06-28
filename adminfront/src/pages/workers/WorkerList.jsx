import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { DUMMY_WORKERS, DUMMY_SERVICES } from '../../data/dummyData';
import * as Yup from 'yup';

export const WorkerList = () => {
  const fields = [
    { name: 'name', label: 'Partner Name', type: 'text', validation: Yup.string().required('Full Name is required') },
    { name: 'phone', label: 'Phone Number', type: 'text', validation: Yup.string().required('Phone is required') },
    {
      name: 'service',
      label: 'Specialty Service',
      type: 'select',
      options: DUMMY_SERVICES.map(s => ({ value: s.name, label: s.name })),
      validation: Yup.string().required('Specialty selection is required'),
    },
    { name: 'rating', label: 'Rating', type: 'text', defaultValue: '5.0 ⭐', validation: Yup.string().required('Rating is required') },
    { name: 'completedBookings', label: 'Completed Jobs', type: 'text', defaultValue: '0', validation: Yup.string().required('Completed bookings count required') },
    { name: 'totalEarnings', label: 'Total Earnings', type: 'text', defaultValue: '$0.00', validation: Yup.string().required('Earnings is required') },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
      ],
      defaultValue: 'Active',
      validation: Yup.string().required('Status is required'),
    },
  ];

  return (
    <CrudPage
      title="Worker List"
      entityName="Worker"
      initialData={DUMMY_WORKERS}
      fields={fields}
      searchPlaceholder="Search workers by name or specialty..."
    />
  );
};

export default WorkerList;
