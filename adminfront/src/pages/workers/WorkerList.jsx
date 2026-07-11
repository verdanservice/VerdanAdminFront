import React, { useState, useEffect } from 'react';
import CrudPage from '../../components/common/CrudPage';
import * as Yup from 'yup';
import WorkerDetails from './WorkerDetails';
import workerService from '../../services/worker.service';

export const WorkerList = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    workerService.getSubServices().then(res => {
      if (res.data && res.data.success && res.data.data) {
        setServices(res.data.data.map(s => s.serviceName));
      }
    }).catch(() => {});
  }, []);

  const fields = [
    { name: 'name', label: 'Partner Name', type: 'text', validation: Yup.string().required('Full Name is required') },
    { name: 'phone', label: 'Phone Number', type: 'text', validation: Yup.string().required('Phone is required') },
    {
      name: 'service',
      label: 'Specialty Service',
      type: 'select',
      options: services.map(s => ({ value: s, label: s })),
      validation: Yup.string().required('Specialty selection is required'),
    },
    { name: 'rating', label: 'Rating', type: 'text', defaultValue: '5.0 ⭐', validation: Yup.string().required('Rating is required') },
    { name: 'completedBookings', label: 'Completed Jobs', type: 'text', defaultValue: '0', validation: Yup.string().required('Completed bookings count required') },
    { name: 'totalEarnings', label: 'Total Earnings', type: 'text', defaultValue: '₹0.00', validation: Yup.string().required('Earnings is required') },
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

  const fetchWorkers = async () => {
    const response = await workerService.getWorkers();
    if (response.data && response.data.success && response.data.data) {
      response.data.data = response.data.data.map(w => ({
        id: w.id,
        name: `${w.firstName || ''} ${w.lastName || ''}`.trim() || 'Partner Account',
        phone: w.phoneNo || w.phone || '',
        service: w.specialtyService || w.service || 'Plumbing',
        rating: w.rating || '5.0 ⭐',
        completedBookings: w.completedJobs || w.completedBookings || '0',
        totalEarnings: w.totalEarnings || '₹0.00',
        status: w.status || 'Active'
      }));
    }
    return response;
  };

  const handleUpdate = async (id, data) => {
    const nameParts = (data.name || '').trim().split(/\s+/);
    const firstName = nameParts[0] || 'Worker';
    const lastName = nameParts.slice(1).join(' ') || 'Partner';
    const payload = {
      firstName,
      lastName,
      phoneNo: data.phone,
      status: data.status,
      specialtyService: data.service
    };
    return workerService.updateWorker(id, payload);
  };

  const handleCreate = async (data) => {
    const nameParts = (data.name || '').trim().split(/\s+/);
    const firstName = nameParts[0] || 'Worker';
    const lastName = nameParts.slice(1).join(' ') || 'Partner';
    const payload = {
      worker: {
        firstName,
        lastName,
        phoneNo: data.phone,
        status: data.status,
        specialtyService: data.service
      },
      password: 'password123'
    };
    return workerService.createWorker(payload);
  };

  const handleDelete = async (id) => {
    return workerService.deleteWorker(id);
  };

  return (
    <CrudPage
      title="Worker List"
      entityName="Worker"
      initialData={[]}
      fields={fields}
      searchPlaceholder="Search workers by name or specialty..."
      renderDetails={(row) => <WorkerDetails workerId={row.id} showHeader={false} />}
      showAddButton={true}
      fetchData={fetchWorkers}
      onCreate={handleCreate}
      onUpdate={handleUpdate}
      onDelete={handleDelete}
    />
  );
};

export default WorkerList;
