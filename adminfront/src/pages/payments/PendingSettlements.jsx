import React, { useState, useEffect } from 'react';
import CrudPage from '../../components/common/CrudPage';
import * as Yup from 'yup';
import workerService from '../../services/worker.service';

export const PendingSettlements = () => {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    workerService.getWorkers().then(res => {
      if (res.data && res.data.success && res.data.data) {
        const list = res.data.data.map(w => `${w.firstName || ''} ${w.lastName || ''}`.trim());
        setWorkers(list);
      }
    }).catch(() => {});
  }, []);

  const fields = [
    { name: 'id', label: 'Payout ID', type: 'text', validation: Yup.string().required('Required') },
    {
      name: 'worker',
      label: 'Worker Name',
      type: 'select',
      options: workers.map(name => ({ value: name, label: name })),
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

  return (
    <CrudPage
      title="Pending Partner Settlements"
      entityName="Payout"
      initialData={[]}
      fields={fields}
      searchPlaceholder="Search pending settlements..."
    />
  );
};

export default PendingSettlements;
