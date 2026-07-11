import React from 'react';
import DataTable from '../../components/tables/DataTable';
import { BookingBarChart } from '../../components/charts/DashboardCharts';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import { FiDownload } from 'react-icons/fi';

export const WorkerReport = () => {
  const workers = React.useMemo(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('verdan_crud_worker') : null;
    return saved ? JSON.parse(saved) : [];
  }, []);

  const chartData = React.useMemo(() => {
    return workers.map(w => ({
      name: w.name ? w.name.split(' ')[0] : 'Worker',
      bookings: w.totalEarnings ? parseFloat(String(w.totalEarnings).replace(/[^0-9.-]+/g, "")) || 0 : 0,
    }));
  }, [workers]);

  const columns = [
    { header: 'Partner Name', accessorKey: 'name' },
    { header: 'Specialty Specialist', accessorKey: 'service' },
    { header: 'Rating Score', accessorKey: 'rating' },
    { header: 'Completed Jobs Count', accessorKey: 'completedBookings' },
    { header: 'Net Payouts Transferred', accessorKey: 'totalEarnings' },
  ];

  const handleExport = () => {
    toast.success('Worker wise performance report exported!');
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-text-main">Worker Performance Report</h2>
          <p className="text-xs text-muted-main">Detailed ratings score, net payouts and job volumes by partner.</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} className="cursor-pointer">
          <FiDownload className="mr-1.5 h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium">
        <h3 className="text-xs font-bold text-text-main mb-4 uppercase tracking-wider">Worker Payout Shares (₹)</h3>
        <BookingBarChart data={chartData} />
      </div>

      <DataTable columns={columns} data={workers} searchPlaceholder="Search worker reports..." />
    </div>
  );
};

export default WorkerReport;
