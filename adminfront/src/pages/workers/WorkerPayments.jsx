import React from 'react';
import { DUMMY_WORKER_PAYMENTS } from '../../data/dummyData';
import DataTable from '../../components/tables/DataTable';
import Badge from '../../components/ui/Badge';

export const WorkerPayments = () => {
  const columns = [
    { header: 'Payout ID', accessorKey: 'id' },
    { header: 'Worker Name', accessorKey: 'worker' },
    { header: 'Net Earnings Payout', accessorKey: 'amount' },
    { header: 'Commission Charged', accessorKey: 'commission' },
    { header: 'Payout Date', accessorKey: 'date' },
    {
      header: 'Payout Status',
      accessorKey: 'status',
      cell: (info) => {
        const val = info.getValue();
        const variant = val === 'Paid' ? 'success' : 'warning';
        return <Badge variant={variant}>{val}</Badge>;
      }
    }
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h2 className="text-xl font-bold font-display text-text-main">Worker Payout Logs</h2>
        <p className="text-xs text-muted-main">Track worker net earnings, platform service fees and commission settlements.</p>
      </div>

      <DataTable columns={columns} data={DUMMY_WORKER_PAYMENTS} searchPlaceholder="Search payouts..." />
    </div>
  );
};

export default WorkerPayments;
