import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import * as Yup from 'yup';
import CustomerDetails from './CustomerDetails';
import customerService from '../../services/customer.service';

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

  const fetchCustomers = async () => {
    const response = await customerService.getCustomers();
    if (response.data && response.data.success && response.data.data) {
      response.data.data = response.data.data.map(c => ({
        id: c.id,
        name: `${c.firstName || ''} ${c.lastName || ''}`.trim() || 'Customer Account',
        email: c.email,
        phone: c.phoneNo || c.phone || '',
        status: c.status || 'Active',
        joinedDate: c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '2026-06-28'
      }));
    }
    return response;
  };

  const handleUpdate = async (id, data) => {
    const nameParts = (data.name || '').trim().split(/\s+/);
    const firstName = nameParts[0] || 'Customer';
    const lastName = nameParts.slice(1).join(' ') || 'Account';
    const payload = {
      firstName,
      lastName,
      email: data.email,
      phoneNo: data.phone,
      status: data.status
    };
    return customerService.updateCustomer(id, payload);
  };

  const handleCreate = async (data) => {
    const nameParts = (data.name || '').trim().split(/\s+/);
    const firstName = nameParts[0] || 'Customer';
    const lastName = nameParts.slice(1).join(' ') || 'Account';
    const payload = {
      customer: {
        firstName,
        lastName,
        email: data.email,
        phoneNo: data.phone
      },
      password: 'password123' // default password for new customers
    };
    return customerService.createCustomer(payload);
  };

  const handleDelete = async (id) => {
    return customerService.deleteCustomer(id);
  };

  return (
    <CrudPage
      title="Customer List"
      entityName="Customer"
      initialData={[]}
      fields={fields}
      searchPlaceholder="Search customers by name, email or phone..."
      renderDetails={(row) => <CustomerDetails customerId={row.id} showHeader={false} />}
      showAddButton={true}
      fetchData={fetchCustomers}
      onCreate={handleCreate}
      onUpdate={handleUpdate}
      onDelete={handleDelete}
    />
  );
};

export default CustomerList;
