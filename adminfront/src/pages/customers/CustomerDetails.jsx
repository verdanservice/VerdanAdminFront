import React, { useState, useEffect } from 'react';
import { DUMMY_BOOKINGS, DUMMY_CUSTOMER_PAYMENTS } from '../../data/dummyData';
import { FiMail, FiPhone, FiCalendar, FiDollarSign, FiClock, FiActivity } from 'react-icons/fi';
import Badge from '../../components/ui/Badge';
import Select from '../../components/ui/Select';
import DataTable from '../../components/tables/DataTable';
import customerService from '../../services/customer.service';

export const CustomerDetails = ({ customerId, showHeader = true }) => {
  const [selectedId, setSelectedId] = useState(customerId || null);
  const [customer, setCustomer] = useState(null);
  const [customerOptions, setCustomerOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (customerId) {
      setSelectedId(customerId);
    }
  }, [customerId]);

  useEffect(() => {
    if (showHeader) {
      customerService.getCustomers().then(res => {
        if (res.data?.success && res.data?.data) {
          setCustomerOptions(res.data.data.map(c => ({
            value: c.id,
            label: `${c.firstName || ''} ${c.lastName || ''}`.trim() || 'Customer Account'
          })));
          if (!selectedId && res.data.data.length > 0) {
            setSelectedId(res.data.data[0].id);
          }
        }
      });
    }
  }, [showHeader]);

  useEffect(() => {
    if (selectedId) {
      setLoading(true);
      customerService.getCustomerById(selectedId).then(res => {
        if (res.data?.success && res.data?.data) {
          const c = res.data.data;
          setCustomer({
            id: c.id,
            name: `${c.firstName || ''} ${c.lastName || ''}`.trim() || 'Customer Account',
            email: c.email,
            phone: c.phoneNo || c.phone || '',
            status: c.status || 'Active',
            joinedDate: c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '2026-06-28'
          });
        }
      }).finally(() => {
        setLoading(false);
      });
    }
  }, [selectedId]);

  if (loading || !customer) {
    return <div className="p-4 text-center text-muted-main">Loading customer details...</div>;
  }

  const bookings = DUMMY_BOOKINGS.filter(b => b.customer === customer.name);
  const payments = DUMMY_CUSTOMER_PAYMENTS.filter(p => p.customer === customer.name);

  const bookingColumns = [
    { header: 'Booking ID', accessorKey: 'id' },
    { header: 'Service', accessorKey: 'service' },
    { header: 'Amount', accessorKey: 'amount' },
    { header: 'Date', accessorKey: 'date' },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (info) => <Badge variant={info.getValue() === 'Completed' ? 'success' : 'warning'}>{info.getValue()}</Badge>
    }
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      {showHeader && (
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <h2 className="text-xl font-bold font-display text-text-main">Customer Explorer</h2>
            <p className="text-xs text-muted-main">Detailed profiling, history logs and payment sheets.</p>
          </div>
          <div className="w-60">
            <Select
              label="Switch Customer"
              value={selectedId}
              onChange={(e) => setSelectedId(Number(e.target.value))}
              options={customerOptions}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="border border-border-main rounded-xl p-6 bg-bg-card shadow-premium flex flex-col gap-5">
          <div className="flex flex-col items-center text-center gap-2 border-b border-border-main pb-5">
            <div className="h-20 w-20 rounded-full bg-primary-main/10 flex items-center justify-center font-display font-bold text-2xl text-primary-main">
              {customer.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-text-main">{customer.name}</h3>
              <p className="text-xs text-muted-main">{customer.email}</p>
            </div>
            <Badge variant={customer.status === 'Active' ? 'success' : 'danger'}>{customer.status}</Badge>
          </div>

          <div className="flex flex-col gap-3.5 text-xs text-text-main">
            <div className="flex items-center gap-3">
              <FiPhone className="text-muted-main h-4 w-4" />
              <span>{customer.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <FiCalendar className="text-muted-main h-4 w-4" />
              <span>Joined on {customer.joinedDate}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Summaries */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Metrics summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 border border-border-main rounded-xl bg-bg-card shadow-sm flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600">
                <FiDollarSign className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-main uppercase font-bold">Total Spent</span>
                <span className="text-lg font-bold text-text-main">₹540.00</span>
              </div>
            </div>
            <div className="p-4 border border-border-main rounded-xl bg-bg-card shadow-sm flex items-center gap-4">
              <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-600">
                <FiActivity className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-main uppercase font-bold">Bookings</span>
                <span className="text-lg font-bold text-text-main">{bookings.length} jobs</span>
              </div>
            </div>
          </div>

          {/* Bookings table */}
          <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium">
            <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider mb-4">Client Bookings</h3>
            <DataTable columns={bookingColumns} data={bookings} searchPlaceholder="Search customer bookings..." />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;
