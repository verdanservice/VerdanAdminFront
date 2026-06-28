import React from 'react';
import DataTable from '../../components/tables/DataTable';
import { BookingBarChart } from '../../components/charts/DashboardCharts';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import { FiDownload } from 'react-icons/fi';

export const GSTReport = () => {
  const columns = [
    { header: 'Filing Month', accessorKey: 'month' },
    { header: 'Taxable Sales Net', accessorKey: 'taxable' },
    { header: 'SGST Collected (9%)', accessorKey: 'sgst' },
    { header: 'CGST Collected (9%)', accessorKey: 'cgst' },
    { header: 'Total GST Paid', accessorKey: 'totalGst' },
  ];

  const handleExport = () => {
    toast.success('GST tax logs exported!');
  };

  const gstData = [
    { month: 'June 2026', taxable: '$38,450.00', sgst: '$3,460.50', cgst: '$3,460.50', totalGst: '$6,921.00' },
    { month: 'May 2026', taxable: '$32,100.00', sgst: '$2,889.00', cgst: '$2,889.00', totalGst: '$5,778.00' },
    { month: 'April 2026', taxable: '$28,400.00', sgst: '$2,556.00', cgst: '$2,556.00', totalGst: '$5,112.00' },
  ];

  const chartData = [
    { name: 'Apr', bookings: 5112 },
    { name: 'May', bookings: 5778 },
    { name: 'Jun', bookings: 6921 },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-text-main">GST Report</h2>
          <p className="text-xs text-muted-main">Full transaction log of SGST/CGST tax invoicing logs.</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} className="cursor-pointer">
          <FiDownload className="mr-1.5 h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium">
        <h3 className="text-xs font-bold text-text-main mb-4 uppercase tracking-wider">GST Tax Invoiced ($)</h3>
        <BookingBarChart data={chartData} />
      </div>

      <DataTable columns={columns} data={gstData} searchPlaceholder="Search tax filings..." />
    </div>
  );
};

export default GSTReport;
