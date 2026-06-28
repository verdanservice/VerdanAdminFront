import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { DUMMY_WORKER_PAYMENTS, DUMMY_WORKERS } from '../../data/dummyData';
import * as Yup from 'yup';

export const WorkerPayments = () => {
  const fields = [
    { name: 'id', label: 'Payout ID', type: 'text', validation: Yup.string().required('Required') },
    {
      name: 'worker',
      label: 'Worker Name',
      type: 'select',
      options: DUMMY_WORKERS.map(w => ({ value: w.name, label: w.name })),
      validation: Yup.string().required('Required'),
    },
    { name: 'amount', label: 'Payout Amount', type: 'text', validation: Yup.string().required('Required') },
    { name: 'commission', label: 'Commission Deducted', type: 'text', validation: Yup.string().required('Required') },
    { name: 'date', label: 'Payout Date', type: 'text', defaultValue: '2026-06-28', validation: Yup.string().required('Required') },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'Paid', label: 'Paid' },
        { value: 'Pending', label: 'Pending' },
      ],
      defaultValue: 'Paid',
      validation: Yup.string().required('Required'),
    },
  ];

  return (
    <CrudPage
      title="Worker Payout Records"
      entityName="Payout"
      initialData={DUMMY_WORKER_PAYMENTS}
      fields={fields}
      searchPlaceholder="Search worker payouts..."
    />
  );
};

export default WorkerPayments;
