import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { DUMMY_WORKER_PAYMENTS, DUMMY_WORKERS } from '../../data/dummyData';
import * as Yup from 'yup';

export const PendingSettlements = () => {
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
      options: [{ value: 'Pending', label: 'Pending' }],
      defaultValue: 'Pending',
      validation: Yup.string().required('Required'),
    },
  ];

  const pendingSettlements = DUMMY_WORKER_PAYMENTS.filter(p => p.status === 'Pending');

  return (
    <CrudPage
      title="Pending Partner Settlements"
      entityName="Payout"
      initialData={pendingSettlements}
      fields={fields}
      searchPlaceholder="Search pending settlements..."
    />
  );
};

export default PendingSettlements;
