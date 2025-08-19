import React, { useState } from 'react';
import { 
  Download, 
  Calendar, 
  Filter,
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart,
  DollarSign,
  Users
} from 'lucide-react';
import ChartCard from '../components/ChartCard.tsx';
import './Reports.css';

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState('last-30-days');
  const [reportType, setReportType] = useState('overview');

  const reportTypes = [
    { value: 'overview', label: 'Overview' },
    { value: 'inventory', label: 'Inventory Analysis' },
    { value: 'sales', label: 'Sales Performance' },
    { value: 'suppliers', label: 'Supplier Performance' },
    { value: 'financial', label: 'Financial Summary' }
  ];

  const dateRanges = [
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'last-30-days', label: 'Last 30 Days' },
    { value: 'last-90-days', label: 'Last 90 Days' },
    { value: 'this-year', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const kpiData = [
    {
      title: 'Total Revenue',
      value: '$347,892',
      change: '+15.3%',
      trend: 'up' as const,
      icon: DollarSign,
      color: '#27ae60'
    },
    {
      title: 'Products Sold',
      value: '2,847',
      change: '+8.7%',
      trend: 'up' as const,
      icon: Package,
      color: '#3498db'
    },
    {
      title: 'Orders Processed',
      value: '1,205',
      change: '+12.4%',
      trend: 'up' as const,
      icon: ShoppingCart,
      color: '#9b59b6'
    },
    {
      title: 'Customer Growth',
      value: '342',
      change: '-2.1%',
      trend: 'down' as const,
      icon: Users,
      color: '#e74c3c'
    }
  ];

  // Sample data for charts
  const salesTrendData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{
      label: 'Sales ($)',
      data: [85000, 92000, 78000, 105000],
      borderColor: '#3498db',
      backgroundColor: 'rgba(52, 152, 219, 0.1)',
      tension: 0.4
    }]
  };

  const inventoryTurnoverData = {
    labels: ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books'],
    datasets: [{
      label: 'Turnover Rate',
      data: [8.5, 6.2, 4.8, 5.9, 3.2],
      backgroundColor: ['#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6'],
      borderWidth: 0
    }]
  };

  const topProductsData = {
    labels: ['iPhone 15 Pro', 'Samsung Galaxy Watch', 'MacBook Air', 'Gaming Mouse', 'Wireless Earbuds'],
    datasets: [{
      label: 'Units Sold',
      data: [245, 189, 156, 134, 125],
      backgroundColor: '#2ecc71',
      borderRadius: 4
    }]
  };

  const supplierPerformanceData = {
    labels: ['Apple Inc.', 'Samsung Corp.', 'Logitech', 'Sony Electronics', 'TechSupply Co.'],
    datasets: [{
      data: [35, 25, 20, 12, 8],
      backgroundColor: ['#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6'],
      borderWidth: 0
    }]
  };

  const revenueByLocationData = {
    labels: ['Main Store', 'Store A', 'Store B', 'Online', 'Store C'],
    datasets: [{
      label: 'Revenue ($)',
      data: [125000, 89000, 76000, 145000, 67000],
      backgroundColor: '#9b59b6',
      borderRadius: 4
    }]
  };

  const stockMovementData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Stock In',
        data: [1200, 1400, 1100, 1600, 1350, 1500],
        borderColor: '#2ecc71',
        backgroundColor: 'rgba(46, 204, 113, 0.1)',
        tension: 0.4
      },
      {
        label: 'Stock Out',
        data: [980, 1150, 890, 1320, 1080, 1250],
        borderColor: '#e74c3c',
        backgroundColor: 'rgba(231, 76, 60, 0.1)',
        tension: 0.4
      }
    ]
  };

  return (
    <div className="reports">
      <div className="reports-header">
        <div className="header-left">
          <h1>Reports & Analytics</h1>
          <p>Comprehensive insights into your business performance</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      <div className="reports-controls">
        <div className="control-group">
          <label htmlFor="report-type">Report Type:</label>
          <select
            id="report-type"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            {reportTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
        
        <div className="control-group">
          <label htmlFor="date-range">Date Range:</label>
          <select
            id="date-range"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            {dateRanges.map(range => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
        
        <button className="btn btn-secondary">
          <Filter size={16} />
          Advanced Filters
        </button>
      </div>

      <div className="kpi-grid">
        {kpiData.map((kpi, index) => {
          const IconComponent = kpi.icon;
          return (
            <div key={index} className="kpi-card">
              <div className="kpi-header">
                <div className="kpi-icon" style={{ backgroundColor: kpi.color }}>
                  <IconComponent size={24} color="white" />
                </div>
                <div className={`kpi-trend ${kpi.trend}`}>
                  {kpi.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  <span>{kpi.change}</span>
                </div>
              </div>
              <div className="kpi-content">
                <h3 className="kpi-value">{kpi.value}</h3>
                <p className="kpi-title">{kpi.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="charts-grid">
        <div className="chart-row">
          <ChartCard
            title="Sales Trend"
            subtitle="Weekly sales performance"
            type="line"
            data={salesTrendData}
          />
          
          <ChartCard
            title="Inventory Turnover"
            subtitle="By category"
            type="bar"
            data={inventoryTurnoverData}
          />
        </div>

        <div className="chart-row">
          <ChartCard
            title="Top Selling Products"
            subtitle="Units sold this month"
            type="bar"
            data={topProductsData}
          />
          
          <ChartCard
            title="Supplier Performance"
            subtitle="By order volume"
            type="pie"
            data={supplierPerformanceData}
          />
        </div>

        <div className="chart-row">
          <ChartCard
            title="Revenue by Location"
            subtitle="Performance across stores"
            type="bar"
            data={revenueByLocationData}
          />
          
          <ChartCard
            title="Stock Movement"
            subtitle="Inbound vs outbound inventory"
            type="line"
            data={stockMovementData}
          />
        </div>
      </div>

      <div className="report-tables">
        <div className="table-section">
          <h3>Top Performing Products</h3>
          <div className="table-container">
            <table className="report-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Units Sold</th>
                  <th>Revenue</th>
                  <th>Profit Margin</th>
                  <th>Growth</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>iPhone 15 Pro</td>
                  <td>245</td>
                  <td>$244,755</td>
                  <td>22.5%</td>
                  <td className="positive">+15.3%</td>
                </tr>
                <tr>
                  <td>Samsung Galaxy Watch</td>
                  <td>189</td>
                  <td>$62,377</td>
                  <td>18.7%</td>
                  <td className="positive">+8.9%</td>
                </tr>
                <tr>
                  <td>MacBook Air M2</td>
                  <td>156</td>
                  <td>$187,044</td>
                  <td>25.1%</td>
                  <td className="positive">+12.4%</td>
                </tr>
                <tr>
                  <td>Gaming Mouse RGB</td>
                  <td>134</td>
                  <td>$10,719</td>
                  <td>35.2%</td>
                  <td className="negative">-2.1%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="table-section">
          <h3>Low Stock Alerts</h3>
          <div className="table-container">
            <table className="report-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Current Stock</th>
                  <th>Reorder Point</th>
                  <th>Days Until Stockout</th>
                  <th>Action Required</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Wireless Earbuds</td>
                  <td>12</td>
                  <td>20</td>
                  <td>5 days</td>
                  <td><span className="action-urgent">Urgent Reorder</span></td>
                </tr>
                <tr>
                  <td>Gaming Mouse</td>
                  <td>4</td>
                  <td>12</td>
                  <td>3 days</td>
                  <td><span className="action-critical">Critical</span></td>
                </tr>
                <tr>
                  <td>MacBook Air M2</td>
                  <td>0</td>
                  <td>5</td>
                  <td>Out of Stock</td>
                  <td><span className="action-critical">Immediate Action</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
