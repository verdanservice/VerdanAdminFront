import React from 'react';
import { DUMMY_CUSTOMER_PAYMENTS } from '../../data/dummyData';
import DataTable from '../../components/tables/DataTable';
import Badge from '../../components/ui/Badge';

export const CustomerPayments = () => {
  const columns = [
    { header: 'Transaction ID', accessorKey: 'id' },
    { header: 'Customer Name', accessorKey: 'customer' },
    { header: 'Booking ID', accessorKey: 'bookingId' },
    { header: 'Amount Paid', accessorKey: 'amount' },
    { header: 'Gateway used', accessorKey: 'gateway' },
    { header: 'Payment Date', accessorKey: 'date' },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (info) => {
        const val = info.getValue();
        const variant = val === 'Paid' ? 'success' : val === 'Pending' ? 'warning' : 'danger';
        return <Badge variant={variant}>{val}</Badge>;
      }
    }
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h2 className="text-xl font-bold font-display text-text-main">Customer Payments Ledger</h2>
        <p className="text-xs text-muted-main">Full transaction log of invoices, refunds, and gateway settlements.</p>
      </div>

      <DataTable columns={columns} data={DUMMY_CUSTOMER_PAYMENTS} searchPlaceholder="Search payments..." />
    </div>
  );
};

export default CustomerPayments;
