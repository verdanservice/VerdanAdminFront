import React, { useState, useEffect } from 'react';
import { FiUsers, FiStar, FiActivity, FiDollarSign } from 'react-icons/fi';
import StatCard from '../../components/cards/StatCard';
import DataTable from '../../components/tables/DataTable';
import Badge from '../../components/ui/Badge';
import workerService from '../../services/worker.service';

export const WorkerOverview = () => {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    workerService.getWorkers().then(res => {
      if (res.data && res.data.success && res.data.data) {
        const list = res.data.data.map(w => ({
          id: w.id,
          name: `${w.firstName || ''} ${w.lastName || ''}`.trim() || 'Partner Account',
          phone: w.phoneNo || w.phone || '',
          service: w.specialtyService || w.service || 'Plumbing',
          rating: w.rating || '5.0 ⭐',
          completedBookings: Number(w.completedJobs || w.completedBookings || 0),
          totalEarnings: Number(w.totalEarnings || 0),
          status: w.status || 'Active'
        }));
        setWorkers(list);
      }
    }).catch(() => {});
  }, []);

  const activeWorkersCount = workers.filter(w => w.status === 'Active').length;
  
  const ratings = workers.map(w => {
    const val = parseFloat(w.rating);
    return isNaN(val) ? 5.0 : val;
  });
  const avgRating = ratings.length > 0 ? (ratings.reduce((sum, r) => sum + r, 0) / ratings.length).toFixed(2) : '0.00';

  const totalJobs = workers.reduce((sum, w) => sum + w.completedBookings, 0);
  const totalPayoutsVal = workers.reduce((sum, w) => sum + w.totalEarnings, 0);
  const totalPayouts = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(totalPayoutsVal);

  const columns = [
    { header: 'Partner Name', accessorKey: 'name' },
    { header: 'Specialty', accessorKey: 'service' },
    { header: 'Rating Score', cell: (info) => <span>{info.row.original.rating}</span> },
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
        <StatCard title="Active Workers" value={activeWorkersCount.toString()} icon={FiUsers} description="currently online" />
        <StatCard title="Average Partner Rating" value={`${avgRating} ⭐`} icon={FiStar} description="based on client reviews" />
        <StatCard title="Jobs Delivered" value={totalJobs.toLocaleString()} icon={FiActivity} description="all time jobs" />
        <StatCard title="Partner Payouts" value={totalPayouts} icon={FiDollarSign} description="aggregate payouts" />
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium flex flex-col gap-4">
        <div>
          <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider">Top Performing Partners</h3>
          <p className="text-[11px] text-muted-main">List of service workers sorted by rating and completed bookings.</p>
        </div>
        <DataTable columns={columns} data={workers} searchPlaceholder="Search partners..." />
      </div>
    </div>
  );
};

export default WorkerOverview;
