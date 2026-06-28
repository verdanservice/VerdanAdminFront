import React from 'react';
import { DUMMY_BOOKINGS } from '../../data/dummyData';
import DataTable from '../../components/tables/DataTable';
import Badge from '../../components/ui/Badge';

export const CustomerBookings = () => {
  const columns = [
    { header: 'Booking ID', accessorKey: 'id' },
    { header: 'Customer Name', accessorKey: 'customer' },
    { header: 'Service Requested', accessorKey: 'service' },
    { header: 'Assigned Worker', accessorKey: 'worker' },
    { header: 'Total Fare', accessorKey: 'amount' },
    { header: 'Job Date', accessorKey: 'date' },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (info) => {
        const val = info.getValue();
        const variant = 
          val === 'Completed' || val === 'Accepted' ? 'success' : 
          val === 'Pending' || val === 'Ongoing' || val === 'Reschedule' ? 'warning' : 
          'danger';
        return <Badge variant={variant}>{val}</Badge>;
      }
    }
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h2 className="text-xl font-bold font-display text-text-main">Customer Booking History</h2>
        <p className="text-xs text-muted-main">Full log of all booked cleaning, repair, and wiring request jobs.</p>
      </div>

      <DataTable columns={columns} data={DUMMY_BOOKINGS} searchPlaceholder="Search customer bookings..." />
    </div>
  );
};

export default CustomerBookings;
