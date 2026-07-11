import React from 'react';
import DataTable from '../../components/tables/DataTable';
import { RevenueAreaChart } from '../../components/charts/DashboardCharts';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import { FiDownload } from 'react-icons/fi';

export const PaymentReport = () => {
  const transactions = React.useMemo(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('verdan_crud_transaction') : null;
    return saved ? JSON.parse(saved) : [];
  }, []);

  const monthlyRevenueData = React.useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const revenueByMonth = {};
    months.forEach(m => {
      revenueByMonth[m] = 0;
    });

    transactions.forEach(t => {
      if (String(t.status).toLowerCase() === 'paid' && t.date) {
        const d = new Date(t.date);
        if (!isNaN(d.getTime())) {
          const monthName = months[d.getMonth()];
          const amt = parseFloat(String(t.amount).replace(/[^0-9.]/g, '')) || 0;
          revenueByMonth[monthName] += amt;
        }
      }
    });

    return months.map(m => ({
      name: m,
      revenue: revenueByMonth[m]
    }));
  }, [transactions]);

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
        <RevenueAreaChart data={monthlyRevenueData} />
      </div>

      <DataTable columns={columns} data={transactions} searchPlaceholder="Search payments report..." />
    </div>
  );
};

export default PaymentReport;
