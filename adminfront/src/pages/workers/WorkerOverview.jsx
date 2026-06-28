import React from 'react';
import { DUMMY_WORKERS } from '../../data/dummyData';
import { FiUsers, FiStar, FiActivity, FiDollarSign } from 'react-icons/fi';
import StatCard from '../../components/cards/StatCard';
import DataTable from '../../components/tables/DataTable';
import Badge from '../../components/ui/Badge';

export const WorkerOverview = () => {
  const columns = [
    { header: 'Partner Name', accessorKey: 'name' },
    { header: 'Specialty', accessorKey: 'service' },
    { header: 'Rating Score', accessorKey: 'rating' },
    { header: 'Completed Jobs', accessorKey: 'completedBookings' },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (info) => <Badge variant={info.getValue() === 'Active' ? 'success' : 'danger'}>{info.getValue()}</Badge>
    }
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h2 className="text-xl font-bold font-display text-text-main">Worker Overview</h2>
        <p className="text-xs text-muted-main">Track worker KPIs, ratings distribution and earnings overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title="Active Workers" value="714" icon={FiUsers} description="currently online" />
        <StatCard title="Average Partner Rating" value="4.82 ⭐" icon={FiStar} description="based on client reviews" />
        <StatCard title="Jobs Delivered" value="8,401" icon={FiActivity} description="all time jobs" />
        <StatCard title="Partner Payouts" value="$142,500.00" icon={FiDollarSign} description="aggregate payouts" />
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium flex flex-col gap-4">
        <div>
          <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider">Top Performing Partners</h3>
          <p className="text-[11px] text-muted-main">List of service workers sorted by rating and completed bookings.</p>
        </div>
        <DataTable columns={columns} data={DUMMY_WORKERS} searchPlaceholder="Search partners..." />
      </div>
    </div>
  );
};

export default WorkerOverview;
