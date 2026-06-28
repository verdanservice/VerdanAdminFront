import React from 'react';
import DataTable from '../../components/tables/DataTable';
import { BookingBarChart } from '../../components/charts/DashboardCharts';
import { DUMMY_BOOKINGS, CHART_BOOKINGS } from '../../data/dummyData';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import { FiDownload } from 'react-icons/fi';

export const BookingReport = () => {
  const columns = [
    { header: 'Booking ID', accessorKey: 'id' },
    { header: 'Customer', accessorKey: 'customer' },
    { header: 'Worker Assigned', accessorKey: 'worker' },
    { header: 'Service Type', accessorKey: 'service' },
    { header: 'Booking Status', accessorKey: 'status' },
    { header: 'Booking Date', accessorKey: 'date' },
  ];

  const handleExport = () => {
    toast.success('Bookings report exported!');
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-text-main">Booking Report</h2>
          <p className="text-xs text-muted-main">Full transaction log of booked cleaning, electrical and plumbing jobs.</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} className="cursor-pointer">
          <FiDownload className="mr-1.5 h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium">
        <h3 className="text-xs font-bold text-text-main mb-4 uppercase tracking-wider">Booking Frequency Trend</h3>
        <BookingBarChart data={CHART_BOOKINGS} />
      </div>

      <DataTable columns={columns} data={DUMMY_BOOKINGS} searchPlaceholder="Search bookings..." />
    </div>
  );
};

export default BookingReport;
