import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Package, 
  ShoppingCart, 
  AlertTriangle,
  DollarSign,
  Users,
  Truck
} from 'lucide-react';
import StatsCard from '../components/StatsCard.tsx';
import ChartCard from '../components/ChartCard.tsx';
import RecentActivity from '../components/RecentActivity.tsx';
import InventoryAlerts from '../components/InventoryAlerts.tsx';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Total Products',
      value: '1,247',
      change: '+12%',
      trend: 'up' as const,
      icon: Package,
      color: '#3498db'
    },
    {
      title: 'Total Orders',
      value: '856',
      change: '+8%',
      trend: 'up' as const,
      icon: ShoppingCart,
      color: '#2ecc71'
    },
    {
      title: 'Low Stock Items',
      value: '23',
      change: '-15%',
      trend: 'down' as const,
      icon: AlertTriangle,
      color: '#f39c12'
    },
    {
      title: 'Revenue',
      value: '$124,567',
      change: '+23%',
      trend: 'up' as const,
      icon: DollarSign,
      color: '#27ae60'
    },
    {
      title: 'Active Suppliers',
      value: '45',
      change: '+3%',
      trend: 'up' as const,
      icon: Truck,
      color: '#9b59b6'
    },
    {
      title: 'Customers',
      value: '1,892',
      change: '+17%',
      trend: 'up' as const,
      icon: Users,
      color: '#e74c3c'
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's what's happening with your inventory today.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="dashboard-content">
        <div className="charts-section">
          <ChartCard
            title="Sales Trends"
            subtitle="Last 7 days"
            type="line"
            data={{
              labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
              datasets: [{
                label: 'Sales',
                data: [12000, 15000, 13000, 18000, 16000, 20000, 22000],
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                tension: 0.4
              }]
            }}
          />
          
          <ChartCard
            title="Inventory Status"
            subtitle="Current stock levels"
            type="doughnut"
            data={{
              labels: ['In Stock', 'Low Stock', 'Out of Stock'],
              datasets: [{
                data: [856, 23, 12],
                backgroundColor: ['#2ecc71', '#f39c12', '#e74c3c'],
                borderWidth: 0
              }]
            }}
          />
          
          <ChartCard
            title="Order Volume"
            subtitle="Monthly comparison"
            type="bar"
            data={{
              labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
              datasets: [{
                label: 'Orders',
                data: [450, 520, 480, 670, 590, 720],
                backgroundColor: '#9b59b6',
                borderRadius: 4
              }]
            }}
          />
          
          <ChartCard
            title="Top Categories"
            subtitle="By revenue"
            type="pie"
            data={{
              labels: ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books'],
              datasets: [{
                data: [35, 25, 20, 12, 8],
                backgroundColor: ['#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6'],
                borderWidth: 0
              }]
            }}
          />
        </div>

        <div className="activity-section">
          <RecentActivity />
          <InventoryAlerts />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
