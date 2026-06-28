import React from 'react';
import DataTable from '../../components/tables/DataTable';
import { BookingBarChart } from '../../components/charts/DashboardCharts';
import { DUMMY_CUSTOMERS } from '../../data/dummyData';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import { FiDownload } from 'react-icons/fi';

export const CustomerReport = () => {
  const columns = [
    { header: 'Customer', accessorKey: 'name' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Phone', accessorKey: 'phone' },
    { header: 'Joined Date', accessorKey: 'joinedDate' },
    { header: 'Account Status', accessorKey: 'status' },
  ];

  const handleExport = () => {
    toast.success('Customer report downloaded!');
  };

  const chartData = [
    { name: 'Jan', bookings: 120 },
    { name: 'Feb', bookings: 250 },
    { name: 'Mar', bookings: 310 },
    { name: 'Apr', bookings: 280 },
    { name: 'May', bookings: 400 },
    { name: 'Jun', bookings: 540 },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-text-main">Customer Report</h2>
          <p className="text-xs text-muted-main">Analytics on user onboarding, activation rates and registrations.</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} className="cursor-pointer">
          <FiDownload className="mr-1.5 h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium">
        <h3 className="text-xs font-bold text-text-main mb-4 uppercase tracking-wider">New Registrations</h3>
        <BookingBarChart data={chartData} />
      </div>

      <DataTable columns={columns} data={DUMMY_CUSTOMERS} searchPlaceholder="Search customer entries..." />
    </div>
  );
};

export default CustomerReport;
