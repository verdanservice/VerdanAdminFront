import React from 'react';
import DataTable from '../../components/tables/DataTable';
import { RevenueAreaChart } from '../../components/charts/DashboardCharts';
import { CHART_REVENUE } from '../../data/dummyData';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import { FiDownload } from 'react-icons/fi';

export const RevenueReport = () => {
  const columns = [
    { header: 'Month', accessorKey: 'name' },
    {
      header: 'Monthly Revenue',
      accessorKey: 'revenue',
      cell: (info) => <span className="font-bold">${info.getValue().toLocaleString()}.00</span>
    },
    {
      header: 'Net Commission Share (15%)',
      accessorKey: 'revenue',
      cell: (info) => <span className="font-semibold text-emerald-600 dark:text-emerald-400">${(info.getValue() * 0.15).toLocaleString()}.00</span>
    },
  ];

  const handleExport = () => {
    toast.success('Revenue Report exported as CSV!');
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-text-main">Monthly Revenue Report</h2>
          <p className="text-xs text-muted-main">Monitor active collections velocity, net shares and monthly targets.</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} className="cursor-pointer">
          <FiDownload className="mr-1.5 h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium">
        <h3 className="text-xs font-bold text-text-main mb-4 uppercase tracking-wider">Revenue Billing Growth</h3>
        <RevenueAreaChart data={CHART_REVENUE} />
      </div>

      <DataTable columns={columns} data={CHART_REVENUE} searchPlaceholder="Search month records..." />
    </div>
  );
};

export default RevenueReport;
