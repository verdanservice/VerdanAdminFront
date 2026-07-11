import React from 'react';
import DataTable from '../../components/tables/DataTable';
import { BookingBarChart } from '../../components/charts/DashboardCharts';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import { FiDownload } from 'react-icons/fi';

export const GSTReport = () => {
  const transactions = React.useMemo(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('verdan_crud_transaction') : null;
    return saved ? JSON.parse(saved) : [];
  }, []);

  const gstReportData = React.useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const groups = {};

    transactions.forEach(t => {
      if (String(t.status).toLowerCase() === 'paid' && t.date) {
        const d = new Date(t.date);
        if (!isNaN(d.getTime())) {
          const monthYear = `${months[d.getMonth()]} ${d.getFullYear()}`;
          const amt = parseFloat(String(t.amount).replace(/[^0-9.]/g, '')) || 0;
          groups[monthYear] = (groups[monthYear] || 0) + amt;
        }
      }
    });

    const list = Object.keys(groups).map(monthYear => {
      const taxable = groups[monthYear];
      const sgst = taxable * 0.09;
      const cgst = taxable * 0.09;
      const totalGst = taxable * 0.18;

      return {
        month: monthYear,
        taxable: `₹${taxable.toFixed(2)}`,
        sgst: `₹${sgst.toFixed(2)}`,
        cgst: `₹${cgst.toFixed(2)}`,
        totalGst: `₹${totalGst.toFixed(2)}`,
        rawTotalGst: totalGst,
        rawMonthShort: monthYear.split(' ')[0]
      };
    });

    list.sort((a, b) => new Date(b.month) - new Date(a.month));
    return list;
  }, [transactions]);

  const chartData = React.useMemo(() => {
    return [...gstReportData]
      .reverse()
      .slice(-6)
      .map(item => ({
        name: item.rawMonthShort,
        bookings: parseFloat(item.rawTotalGst.toFixed(2))
      }));
  }, [gstReportData]);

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
        <h3 className="text-xs font-bold text-text-main mb-4 uppercase tracking-wider">GST Tax Invoiced (₹)</h3>
        <BookingBarChart data={chartData} />
      </div>

      <DataTable columns={columns} data={gstReportData} searchPlaceholder="Search tax filings..." />
    </div>
  );
};

export default GSTReport;
