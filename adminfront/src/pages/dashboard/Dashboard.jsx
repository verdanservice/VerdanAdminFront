import React from 'react';
import { 
  FiUsers, FiActivity, FiDollarSign, FiCalendar, FiClock, FiCheckCircle, FiXCircle, FiTrendingUp, FiBriefcase 
} from 'react-icons/fi';
import StatCard from '../../components/cards/StatCard';
import { 
  RevenueAreaChart, ServiceEarningsChart, BookingBarChart 
} from '../../components/charts/DashboardCharts';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import DataTable from '../../components/tables/DataTable';
import Badge from '../../components/ui/Badge';
import { 
  CHART_REVENUE, CHART_SERVICE_EARNINGS, CHART_BOOKINGS, DUMMY_BOOKINGS, DUMMY_CUSTOMER_PAYMENTS 
} from '../../data/dummyData';
import { useSelector } from 'react-redux';

export const Dashboard = () => {
  const usersCount = useSelector((state) => state.users.list.length);

  // Recent Booking Columns
  const bookingColumns = [
    { header: 'Booking ID', accessorKey: 'id' },
    { header: 'Customer', accessorKey: 'customer' },
    { header: 'Worker', accessorKey: 'worker' },
    { header: 'Service', accessorKey: 'service' },
    { header: 'Amount', accessorKey: 'amount' },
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

  // Recent Payment Columns
  const paymentColumns = [
    { header: 'TXN ID', accessorKey: 'id' },
    { header: 'Customer', accessorKey: 'customer' },
    { header: 'Booking ID', accessorKey: 'bookingId' },
    { header: 'Amount', accessorKey: 'amount' },
    { header: 'Gateway', accessorKey: 'gateway' },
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

  const userPerformanceData = [
    { name: 'Robert D.', tasks: 48 },
    { name: 'Scarlett J.', tasks: 62 },
    { name: 'Chris H.', tasks: 35 },
    { name: 'Mark R.', tasks: 22 },
    { name: 'Tom H.', tasks: 15 },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-display text-text-main">Dashboard</h1>
        <p className="text-xs text-muted-main">Realtime indicators, operations overview and billing reports.</p>
      </div>

      {/* Grid of Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <StatCard 
          title="Total Customers" 
          value="14,284" 
          icon={FiUsers} 
          trend="+12%" 
          description="from last month" 
          delay={0}
        />
        <StatCard 
          title="Total Workers" 
          value="892" 
          icon={FiActivity} 
          trend="+8%" 
          description="online listings" 
          delay={1}
        />
        <StatCard 
          title="Total Users" 
          value={String(usersCount)} 
          icon={FiBriefcase} 
          trend="+3%" 
          description="active user profiles" 
          delay={2}
        />
        <StatCard 
          title="Total Bookings" 
          value="4,821" 
          icon={FiCalendar} 
          trend="+15%" 
          description="completed cycles" 
          delay={3}
        />
        <StatCard 
          title="Pending Bookings" 
          value="34" 
          icon={FiClock} 
          trend="-5%" 
          trendType="down"
          description="backlog depth" 
          delay={4}
        />
        <StatCard 
          title="Completed Bookings" 
          value="4,320" 
          icon={FiCheckCircle} 
          trend="+18%" 
          description="satisfaction 98%" 
          delay={5}
        />
        <StatCard 
          title="Cancelled Bookings" 
          value="467" 
          icon={FiXCircle} 
          trend="-2%" 
          trendType="down"
          description="cancellation rate" 
          delay={6}
        />
        <StatCard 
          title="Today's Revenue" 
          value="$1,450.00" 
          icon={FiDollarSign} 
          trend="+22%" 
          description="vs yesterday" 
          delay={7}
        />
      </div>

      {/* Visual Analytics Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 border border-border-main rounded-xl bg-bg-card shadow-premium flex flex-col gap-4">
          <div>
            <h3 className="font-display font-semibold text-xs text-text-main uppercase tracking-wider">Revenue Trend</h3>
            <p className="text-[10px] text-muted-main">Monthly collection billing cycles.</p>
          </div>
          <RevenueAreaChart data={CHART_REVENUE} />
        </div>

        <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium flex flex-col gap-4">
          <div>
            <h3 className="font-display font-semibold text-xs text-text-main uppercase tracking-wider">Service Share</h3>
            <p className="text-[10px] text-muted-main">Earning distribution by service.</p>
          </div>
          <ServiceEarningsChart data={CHART_SERVICE_EARNINGS} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium flex flex-col gap-4">
          <div>
            <h3 className="font-display font-semibold text-xs text-text-main uppercase tracking-wider">User Performance</h3>
            <p className="text-[10px] text-muted-main">Resolved dashboard tasks volume.</p>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userPerformanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    borderColor: 'var(--border)',
                    color: 'var(--foreground)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="tasks" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 p-5 border border-border-main rounded-xl bg-bg-card shadow-premium flex flex-col gap-4">
          <div>
            <h3 className="font-display font-semibold text-xs text-text-main uppercase tracking-wider">Recent Bookings</h3>
            <p className="text-[10px] text-muted-main">Monitor active job bookings status.</p>
          </div>
          <DataTable columns={bookingColumns} data={DUMMY_BOOKINGS.slice(0, 4)} searchPlaceholder="Filter bookings..." />
        </div>
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium flex flex-col gap-4">
        <div>
          <h3 className="font-display font-semibold text-xs text-text-main uppercase tracking-wider">Recent Transactions</h3>
          <p className="text-[10px] text-muted-main">Audit incoming client customer transactions.</p>
        </div>
        <DataTable columns={paymentColumns} data={DUMMY_CUSTOMER_PAYMENTS} searchPlaceholder="Search transactions..." />
      </div>
    </div>
  );
};

export default Dashboard;
