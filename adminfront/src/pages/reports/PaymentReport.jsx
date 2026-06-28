import React from 'react';
import DataTable from '../../components/tables/DataTable';
import { RevenueAreaChart } from '../../components/charts/DashboardCharts';
import { DUMMY_CUSTOMER_PAYMENTS, CHART_REVENUE } from '../../data/dummyData';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import { FiDownload } from 'react-icons/fi';

export const PaymentReport = () => {
  const columns = [
    { header: 'TXN ID', accessorKey: 'id' },
    { header: 'Customer Name', accessorKey: 'customer' },
    { header: 'Booking ID', accessorKey: 'bookingId' },
    { header: 'Amount Paid', accessorKey: 'amount' },
    { header: 'Gateway Gateway', accessorKey: 'gateway' },
    { header: 'Payment Date', accessorKey: 'date' },
  ];

  const handleExport = () => {
    toast.success('Payment Report exported successfully as CSV!');
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-text-main">Payment Report</h2>
          <p className="text-xs text-muted-main">Full transaction log of invoices and billing gateways.</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} className="cursor-pointer">
          <FiDownload className="mr-1.5 h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium">
        <h3 className="text-xs font-bold text-text-main mb-4 uppercase tracking-wider">Transaction Trends</h3>
        <RevenueAreaChart data={CHART_REVENUE} />
      </div>

      <DataTable columns={columns} data={DUMMY_CUSTOMER_PAYMENTS} searchPlaceholder="Search payments report..." />
    </div>
  );
};

export default PaymentReport;
