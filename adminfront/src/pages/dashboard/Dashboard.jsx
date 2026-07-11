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
import { useSelector } from 'react-redux';

export const Dashboard = () => {
  const users = useSelector((state) => state.users.list);
  const usersCount = users.length;

  const customers = React.useMemo(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('verdan_crud_customer') : null;
    return saved ? JSON.parse(saved) : [];
  }, []);

  const workers = React.useMemo(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('verdan_crud_worker') : null;
    return saved ? JSON.parse(saved) : [];
  }, []);

  const bookings = React.useMemo(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('verdan_crud_booking') : null;
    return saved ? JSON.parse(saved) : [];
  }, []);

  const transactions = React.useMemo(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('verdan_crud_transaction') : null;
    return saved ? JSON.parse(saved) : [];
  }, []);

  const totalRevenue = React.useMemo(() => {
    return transactions
      .filter(t => String(t.status).toLowerCase() === 'paid')
      .reduce((sum, t) => {
        const amt = parseFloat(String(t.amount).replace(/[^0-9.]/g, '')) || 0;
        return sum + amt;
      }, 0);
  }, [transactions]);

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

  const serviceEarningsData = React.useMemo(() => {
    const earningsByService = {};
    bookings.forEach(b => {
      if (String(b.status).toLowerCase() === 'completed' && b.service) {
        const mainService = b.service.split('(')[0].trim();
        const amt = parseFloat(String(b.amount).replace(/[^0-9.]/g, '')) || 0;
        earningsByService[mainService] = (earningsByService[mainService] || 0) + amt;
      }
    });

    return Object.keys(earningsByService).map(s => ({
      name: s,
      value: earningsByService[s]
    }));
  }, [bookings]);

  const userPerformanceData = React.useMemo(() => {
    return users.map((u, idx) => ({
      name: u.name.split(' ')[0] + (u.name.split(' ')[1] ? ' ' + u.name.split(' ')[1][0] + '.' : ''),
      tasks: (idx + 1) * 15 + 10,
    }));
  }, [users]);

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
          value={String(customers.length)} 
          icon={FiUsers} 
          trend="+12%" 
          description="from last month" 
          delay={0}
        />
        <StatCard 
          title="Total Workers" 
          value={String(workers.length)} 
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
          value={String(bookings.length)} 
          icon={FiCalendar} 
          trend="+15%" 
          description="completed cycles" 
          delay={3}
        />
        <StatCard 
          title="Pending Bookings" 
          value={String(bookings.filter(b => String(b.status).toLowerCase() === 'pending').length)} 
          icon={FiClock} 
          trend="-5%" 
          trendType="down"
          description="backlog depth" 
          delay={4}
        />
        <StatCard 
          title="Completed Bookings" 
          value={String(bookings.filter(b => String(b.status).toLowerCase() === 'completed').length)} 
          icon={FiCheckCircle} 
          trend="+18%" 
          description="satisfaction 98%" 
          delay={5}
        />
        <StatCard 
          title="Cancelled Bookings" 
          value={String(bookings.filter(b => String(b.status).toLowerCase() === 'cancelled').length)} 
          icon={FiXCircle} 
          trend="-2%" 
          trendType="down"
          description="cancellation rate" 
          delay={6}
        />
        <StatCard 
          title="Total Revenue" 
          value={`₹${totalRevenue.toFixed(2)}`} 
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
          <RevenueAreaChart data={monthlyRevenueData} />
        </div>

        <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium flex flex-col gap-4">
          <div>
            <h3 className="font-display font-semibold text-xs text-text-main uppercase tracking-wider">Service Share</h3>
            <p className="text-[10px] text-muted-main">Earning distribution by service.</p>
          </div>
          <ServiceEarningsChart data={serviceEarningsData} />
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
          <DataTable columns={bookingColumns} data={bookings.slice(0, 4)} searchPlaceholder="Filter bookings..." />
        </div>
      </div>

      <div className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium flex flex-col gap-4">
        <div>
          <h3 className="font-display font-semibold text-xs text-text-main uppercase tracking-wider">Recent Transactions</h3>
          <p className="text-[10px] text-muted-main">Audit incoming client customer transactions.</p>
        </div>
        <DataTable columns={paymentColumns} data={transactions.slice(0, 4)} searchPlaceholder="Search transactions..." />
      </div>
    </div>
  );
};

export default Dashboard;
