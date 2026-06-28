import React from 'react';
import { DUMMY_BOOKINGS } from '../../data/dummyData';
import DataTable from '../../components/tables/DataTable';
import Badge from '../../components/ui/Badge';

export const WorkerHistory = () => {
  const columns = [
    { header: 'Job ID', accessorKey: 'id' },
    { header: 'Worker Name', accessorKey: 'worker' },
    { header: 'Customer Name', accessorKey: 'customer' },
    { header: 'Job Details', accessorKey: 'service' },
    { header: 'Payout Rate', accessorKey: 'amount' },
    { header: 'Finished Date', accessorKey: 'date' },
    {
      header: 'Job Status',
      accessorKey: 'status',
      cell: (info) => {
        const val = info.getValue();
        const variant = val === 'Completed' ? 'success' : 'warning';
        return <Badge variant={variant}>{val}</Badge>;
      }
    }
  ];

  const completedJobs = DUMMY_BOOKINGS.filter(b => b.status === 'Completed');

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h2 className="text-xl font-bold font-display text-text-main">Worker Working History</h2>
        <p className="text-xs text-muted-main">Full transaction log of completed service partner jobs.</p>
      </div>

      <DataTable columns={columns} data={completedJobs} searchPlaceholder="Search job history..." />
    </div>
  );
};

export default WorkerHistory;
