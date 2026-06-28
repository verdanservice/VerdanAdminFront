import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { DUMMY_CUSTOMERS } from '../../data/dummyData';
import * as Yup from 'yup';

export const CustomerList = () => {
  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', validation: Yup.string().required('Full Name is required') },
    { name: 'email', label: 'Email Address', type: 'text', validation: Yup.string().email('Invalid email').required('Email is required') },
    { name: 'phone', label: 'Phone Number', type: 'text', validation: Yup.string().required('Phone is required') },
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
    { name: 'joinedDate', label: 'Joined Date', type: 'text', defaultValue: '2026-06-28', validation: Yup.string().required('Joined Date is required') },
  ];

  return (
    <CrudPage
      title="Customer List"
      entityName="Customer"
      initialData={DUMMY_CUSTOMERS}
      fields={fields}
      searchPlaceholder="Search customers by name, email or phone..."
    />
  );
};

export default CustomerList;
