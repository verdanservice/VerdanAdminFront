// Mock Data for Super Admin Panel

export const DUMMY_COUNTRIES = [
  { id: 1, name: 'India', code: 'IN', currency: 'INR', status: 'Active' },
  { id: 2, name: 'United States', code: 'US', currency: 'USD', status: 'Active' },
  { id: 3, name: 'United Kingdom', code: 'UK', currency: 'GBP', status: 'Active' },
  { id: 4, name: 'United Arab Emirates', code: 'AE', currency: 'AED', status: 'Active' },
  { id: 5, name: 'Canada', code: 'CA', currency: 'CAD', status: 'Inactive' },
];

export const DUMMY_STATES = [
  { id: 1, name: 'Maharashtra', country: 'India', code: 'MH', status: 'Active' },
  { id: 2, name: 'California', country: 'United States', code: 'CA', status: 'Active' },
  { id: 3, name: 'New York', country: 'United States', code: 'NY', status: 'Active' },
  { id: 4, name: 'Karnataka', country: 'India', code: 'KA', status: 'Active' },
  { id: 5, name: 'Dubai', country: 'United Arab Emirates', code: 'DXB', status: 'Active' },
];

export const DUMMY_CITIES = [
  { id: 1, name: 'Mumbai', state: 'Maharashtra', country: 'India', status: 'Active' },
  { id: 2, name: 'Bengaluru', state: 'Karnataka', country: 'India', status: 'Active' },
  { id: 3, name: 'Los Angeles', state: 'California', country: 'United States', status: 'Active' },
  { id: 4, name: 'New York City', state: 'New York', country: 'United States', status: 'Active' },
  { id: 5, name: 'Dubai City', state: 'Dubai', country: 'United Arab Emirates', status: 'Active' },
];

export const DUMMY_SERVICES = [
  { id: 1, name: 'Plumbing', description: 'Leaks, installations, repairs', commissionRate: '15%', status: 'Active' },
  { id: 2, name: 'Electrician', description: 'Wiring, fixtures, short circuits', commissionRate: '15%', status: 'Active' },
  { id: 3, name: 'House Cleaning', description: 'Deep clean, sanitization, dusting', commissionRate: '20%', status: 'Active' },
  { id: 4, name: 'Appliance Repair', description: 'AC, Fridge, Washing Machine fixes', commissionRate: '12%', status: 'Active' },
  { id: 5, name: 'Pest Control', description: 'Bed bugs, termites, general sanitizing', commissionRate: '18%', status: 'Inactive' },
];

export const DUMMY_INSIDE_SERVICES = [
  { id: 1, name: 'Tap Installation', service: 'Plumbing', basePrice: '$20', status: 'Active' },
  { id: 2, name: 'AC Servicing', service: 'Appliance Repair', basePrice: '$45', status: 'Active' },
  { id: 3, name: 'Switchboard Fixing', service: 'Electrician', basePrice: '$15', status: 'Active' },
  { id: 4, name: 'Kitchen Deep Clean', service: 'House Cleaning', basePrice: '$80', status: 'Active' },
  { id: 5, name: 'Bathroom Deep Clean', service: 'House Cleaning', basePrice: '$40', status: 'Active' },
];

export const DUMMY_PAYMENT_MASTERS = [
  { id: 1, name: 'Stripe Gateway', type: 'Credit/Debit Card', status: 'Active' },
  { id: 2, name: 'Razorpay Gateway', type: 'UPI/Net Banking', status: 'Active' },
  { id: 3, name: 'PayPal Express', type: 'Digital Wallet', status: 'Active' },
  { id: 4, name: 'Cash On Delivery', type: 'Offline Cash', status: 'Active' },
  { id: 5, name: 'Apple Pay', type: 'Mobile Wallet', status: 'Inactive' },
];

export const DUMMY_CUSTOMERS = [
  { id: 1, name: 'Sarah Connor', email: 'sarah.c@gmail.com', phone: '+1 555-1234', status: 'Active', joinedDate: '2026-01-10' },
  { id: 2, name: 'Bruce Wayne', email: 'bruce@waynecorp.com', phone: '+1 555-9999', status: 'Active', joinedDate: '2026-02-15' },
  { id: 3, name: 'Tony Stark', email: 'tony@stark.com', phone: '+1 555-3000', status: 'Active', joinedDate: '2026-03-01' },
  { id: 4, name: 'Peter Parker', email: 'peter@dailybugle.com', phone: '+1 555-0101', status: 'Inactive', joinedDate: '2026-04-18' },
  { id: 5, name: 'Clark Kent', email: 'clark@dailyplanet.com', phone: '+1 555-3344', status: 'Active', joinedDate: '2026-05-22' },
];

export const DUMMY_WORKERS = [
  { id: 1, name: 'John Doe', service: 'Plumbing', rating: '4.8 ⭐', completedBookings: 84, totalEarnings: '$3,450.00', status: 'Active', phone: '+1 555-6677' },
  { id: 2, name: 'David Miller', service: 'Electrician', rating: '4.9 ⭐', completedBookings: 120, totalEarnings: '$5,120.00', status: 'Active', phone: '+1 555-8899' },
  { id: 3, name: 'Emma Watson', service: 'House Cleaning', rating: '4.7 ⭐', completedBookings: 65, totalEarnings: '$2,800.00', status: 'Active', phone: '+1 555-1122' },
  { id: 4, name: 'Chris Evans', service: 'Appliance Repair', rating: '4.6 ⭐', completedBookings: 43, totalEarnings: '$1,950.00', status: 'Inactive', phone: '+1 555-4433' },
  { id: 5, name: 'Jane Foster', service: 'House Cleaning', rating: '4.9 ⭐', completedBookings: 92, totalEarnings: '$4,100.00', status: 'Active', phone: '+1 555-2288' },
];

export const DUMMY_BOOKINGS = [
  { id: 'BK-9921', customer: 'Sarah Connor', worker: 'John Doe', service: 'Plumbing (Tap Leak)', amount: '$45.00', date: '2026-06-28', status: 'Pending' },
  { id: 'BK-9922', customer: 'Bruce Wayne', worker: 'David Miller', service: 'Electrician (Wiring)', amount: '$150.00', date: '2026-06-28', status: 'Ongoing' },
  { id: 'BK-9923', customer: 'Tony Stark', worker: 'Chris Evans', service: 'AC Installation', amount: '$300.00', date: '2026-06-27', status: 'Completed' },
  { id: 'BK-9924', customer: 'Peter Parker', worker: 'Emma Watson', service: 'House Cleaning', amount: '$90.00', date: '2026-06-26', status: 'Completed' },
  { id: 'BK-9925', customer: 'Clark Kent', worker: 'Jane Foster', service: 'Sofa Cleaning', amount: '$60.00', date: '2026-06-25', status: 'Cancelled' },
  { id: 'BK-9926', customer: 'Sarah Connor', worker: 'David Miller', service: 'Switch Repair', amount: '$35.00', date: '2026-06-29', status: 'Accepted' },
  { id: 'BK-9927', customer: 'Tony Stark', worker: 'John Doe', service: 'Basement Plumbing', amount: '$120.00', date: '2026-07-02', status: 'Reschedule' },
];

export const DUMMY_CUSTOMER_PAYMENTS = [
  { id: 'TXN-401', customer: 'Sarah Connor', bookingId: 'BK-9921', amount: '$45.00', gateway: 'Stripe', status: 'Pending', date: '2026-06-28' },
  { id: 'TXN-402', customer: 'Bruce Wayne', bookingId: 'BK-9922', amount: '$150.00', gateway: 'Stripe', status: 'Paid', date: '2026-06-28' },
  { id: 'TXN-403', customer: 'Tony Stark', bookingId: 'BK-9923', amount: '$300.00', gateway: 'Razorpay', status: 'Paid', date: '2026-06-27' },
  { id: 'TXN-404', customer: 'Peter Parker', bookingId: 'BK-9924', amount: '$90.00', gateway: 'PayPal', status: 'Paid', date: '2026-06-26' },
  { id: 'TXN-405', customer: 'Clark Kent', bookingId: 'BK-9925', amount: '$60.00', gateway: 'Refunded', status: 'Refunded', date: '2026-06-25' },
];

export const DUMMY_WORKER_PAYMENTS = [
  { id: 'PAY-801', worker: 'John Doe', amount: '$38.25', commission: '$6.75', status: 'Paid', date: '2026-06-27' },
  { id: 'PAY-802', worker: 'Emma Watson', amount: '$72.00', commission: '$18.00', status: 'Paid', date: '2026-06-26' },
  { id: 'PAY-803', worker: 'David Miller', amount: '$127.50', commission: '$22.50', status: 'Pending', date: '2026-06-28' },
  { id: 'PAY-804', worker: 'Jane Foster', amount: '$48.00', commission: '$12.00', status: 'Paid', date: '2026-06-25' },
];

export const DUMMY_SERVICE_PAYMENTS = [
  { id: 1, service: 'Plumbing', totalEarnings: '$4,520.00', commissionEarned: '$678.00', bookingsCount: 105 },
  { id: 2, service: 'Electrician', totalEarnings: '$6,850.00', commissionEarned: '$1,027.50', bookingsCount: 142 },
  { id: 3, service: 'House Cleaning', totalEarnings: '$8,200.00', commissionEarned: '$1,640.00', bookingsCount: 188 },
  { id: 4, service: 'Appliance Repair', totalEarnings: '$3,100.00', commissionEarned: '$372.00', bookingsCount: 68 },
];

export const DUMMY_BANNERS = [
  { id: 1, title: 'Summer Plumbing Offer', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300', type: 'Home Banner', status: 'Active' },
  { id: 2, title: 'AC Servicing Flat 20% Off', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300', type: 'Offer Banner', status: 'Active' },
  { id: 3, title: 'Welcome Coupon Banner', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300', type: 'Popup Banner', status: 'Inactive' },
];

export const DUMMY_COUPONS = [
  { id: 1, code: 'WELCOME50', discount: '50%', maxDiscount: '$20', minOrder: '$30', expiryDate: '2026-12-31', status: 'Active' },
  { id: 2, code: 'SUMMER20', discount: '20%', maxDiscount: '$50', minOrder: '$50', expiryDate: '2026-08-31', status: 'Active' },
  { id: 3, code: 'CLEANFREE', discount: '100%', maxDiscount: '$15', minOrder: '$100', expiryDate: '2026-07-15', status: 'Inactive' },
];

export const DUMMY_NOTIFICATIONS = [
  { id: 1, title: 'System Maintenance scheduled', body: 'Under maintenance on Sunday at 2 AM', type: 'All Users', scheduledTime: '2026-07-01 02:00' },
  { id: 2, title: 'Plumber Promo Pushes', body: 'Need leaks fixed? Use PLUMB20', type: 'Customers', scheduledTime: '2026-06-29 10:00' },
  { id: 3, title: 'New Onboarding Checklist', body: 'Please verify bank details', type: 'Workers', scheduledTime: '2026-06-28 14:00' },
];

export const DUMMY_DISTANCES = [
  { id: 1, city: 'Mumbai', baseRange: '0 - 5 km', basePrice: '$2.00', excessPricePerKm: '$0.50', status: 'Active' },
  { id: 2, city: 'Bengaluru', baseRange: '0 - 4 km', basePrice: '$1.50', excessPricePerKm: '$0.40', status: 'Active' },
  { id: 3, city: 'New York City', baseRange: '0 - 3 miles', basePrice: '$4.00', excessPricePerMile: '$1.20', status: 'Active' },
];

// Analytical Chart Data
export const CHART_REVENUE = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 4800 },
  { name: 'Mar', revenue: 6100 },
  { name: 'Apr', revenue: 5900 },
  { name: 'May', revenue: 8000 },
  { name: 'Jun', revenue: 9500 },
];

export const CHART_SERVICE_EARNINGS = [
  { name: 'Plumbing', value: 4520 },
  { name: 'Electrician', value: 6850 },
  { name: 'Cleaning', value: 8200 },
  { name: 'Appliances', value: 3100 },
];

export const CHART_BOOKINGS = [
  { name: 'Mon', bookings: 24 },
  { name: 'Tue', bookings: 32 },
  { name: 'Wed', bookings: 40 },
  { name: 'Thu', bookings: 35 },
  { name: 'Fri', bookings: 48 },
  { name: 'Sat', bookings: 55 },
  { name: 'Sun', bookings: 38 },
];
