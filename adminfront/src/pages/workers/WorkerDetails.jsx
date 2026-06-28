import React, { useState } from 'react';
import { DUMMY_WORKERS, DUMMY_BOOKINGS, DUMMY_WORKER_PAYMENTS } from '../../data/dummyData';
import { FiPhone, FiStar, FiActivity, FiDollarSign, FiAward, FiSettings } from 'react-icons/fi';
import Badge from '../../components/ui/Badge';
import Select from '../../components/ui/Select';
import DataTable from '../../components/tables/DataTable';

export const WorkerDetails = () => {
  const [selectedId, setSelectedId] = useState(1);

  const worker = DUMMY_WORKERS.find(w => w.id === Number(selectedId)) || DUMMY_WORKERS[0];
  const bookings = DUMMY_BOOKINGS.filter(b => b.worker === worker.name);
  const payouts = DUMMY_WORKER_PAYMENTS.filter(p => p.worker === worker.name);

  const bookingColumns = [
    { header: 'Booking ID', accessorKey: 'id' },
    { header: 'Customer', accessorKey: 'customer' },
    { header: 'Service', accessorKey: 'service' },
    { header: 'Fare', accessorKey: 'amount' },
    { header: 'Date', accessorKey: 'date' },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (info) => <Badge variant={info.getValue() === 'Completed' ? 'success' : 'warning'}>{info.getValue()}</Badge>
    }
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-text-main">Worker Profiling</h2>
          <p className="text-xs text-muted-main">Detailed ratings, customer reviews, history logs and payouts sheets.</p>
        </div>
        <div className="w-60">
          <Select
            label="Switch Worker"
            value={selectedId}
            onChange={(e) => setSelectedId(Number(e.target.value))}
            options={DUMMY_WORKERS.map(w => ({ value: w.id, label: w.name }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Worker Summary Profile */}
        <div className="border border-border-main rounded-xl p-6 bg-bg-card shadow-premium flex flex-col gap-5">
          <div className="flex flex-col items-center text-center gap-2 border-b border-border-main pb-5">
            <div className="h-20 w-20 rounded-full bg-primary-main/10 flex items-center justify-center font-display font-bold text-2xl text-primary-main">
              {worker.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-text-main">{worker.name}</h3>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold">{worker.service}</p>
            </div>
            <Badge variant={worker.status === 'Active' ? 'success' : 'danger'}>{worker.status}</Badge>
          </div>

          <div className="flex flex-col gap-3.5 text-xs text-text-main">
            <div className="flex items-center gap-3">
              <FiPhone className="text-muted-main h-4 w-4" />
              <span>{worker.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <FiStar className="text-amber-500 h-4 w-4 fill-current" />
              <span>Rating: {worker.rating}</span>
            </div>
            <div className="flex items-center gap-3">
              <FiAward className="text-indigo-600 h-4 w-4" />
              <span>Jobs Completed: {worker.completedBookings}</span>
            </div>
            <div className="flex items-center gap-3">
              <FiDollarSign className="text-muted-main h-4 w-4" />
              <span className="font-bold">Total Payouts: {worker.totalEarnings}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Summaries */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 border border-border-main rounded-xl bg-bg-card shadow-sm flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600">
                <FiDollarSign className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-main uppercase font-bold">Earnings</span>
                <span className="text-lg font-bold text-text-main">{worker.totalEarnings}</span>
              </div>
            </div>
            <div className="p-4 border border-border-main rounded-xl bg-bg-card shadow-sm flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-600">
                <FiActivity className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-main uppercase font-bold">Assigned Jobs</span>
                <span className="text-lg font-bold text-text-main">{bookings.length}</span>
              </div>
            </div>
            <div className="p-4 border border-border-main rounded-xl bg-bg-card shadow-sm flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-600">
                <FiStar className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-main uppercase font-bold">Specialty</span>
                <span className="text-sm font-bold text-text-main truncate mt-1">{worker.service}</span>
              </div>
            </div>
          </div>

          <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium">
            <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider mb-4">Assigned Jobs</h3>
            <DataTable columns={bookingColumns} data={bookings} searchPlaceholder="Search bookings..." />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerDetails;
