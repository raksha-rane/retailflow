import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit,
  Truck,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import './Orders.css';

interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  customerEmail: string;
  items: number;
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  orderDate: string;
  expectedDelivery?: string;
  shippingAddress: string;
}

const Orders: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const orders: Order[] = [
    {
      id: '1',
      orderNumber: 'ORD-2024-001247',
      customer: 'John Smith',
      customerEmail: 'john.smith@email.com',
      items: 3,
      totalAmount: 2847.97,
      status: 'processing',
      priority: 'high',
      orderDate: '2024-01-15',
      expectedDelivery: '2024-01-18',
      shippingAddress: '123 Main St, New York, NY 10001'
    },
    {
      id: '2',
      orderNumber: 'ORD-2024-001248',
      customer: 'Sarah Johnson',
      customerEmail: 'sarah.j@email.com',
      items: 1,
      totalAmount: 329.99,
      status: 'shipped',
      priority: 'medium',
      orderDate: '2024-01-14',
      expectedDelivery: '2024-01-17',
      shippingAddress: '456 Oak Ave, Los Angeles, CA 90210'
    },
    {
      id: '3',
      orderNumber: 'ORD-2024-001249',
      customer: 'Mike Wilson',
      customerEmail: 'mike.wilson@email.com',
      items: 2,
      totalAmount: 1598.98,
      status: 'delivered',
      priority: 'medium',
      orderDate: '2024-01-12',
      expectedDelivery: '2024-01-15',
      shippingAddress: '789 Pine St, Chicago, IL 60601'
    },
    {
      id: '4',
      orderNumber: 'ORD-2024-001250',
      customer: 'Emily Davis',
      customerEmail: 'emily.davis@email.com',
      items: 5,
      totalAmount: 567.45,
      status: 'pending',
      priority: 'low',
      orderDate: '2024-01-15',
      expectedDelivery: '2024-01-20',
      shippingAddress: '321 Elm St, Houston, TX 77001'
    },
    {
      id: '5',
      orderNumber: 'ORD-2024-001251',
      customer: 'David Brown',
      customerEmail: 'david.brown@email.com',
      items: 1,
      totalAmount: 1199.00,
      status: 'cancelled',
      priority: 'medium',
      orderDate: '2024-01-13',
      shippingAddress: '654 Maple Dr, Phoenix, AZ 85001'
    }
  ];

  const statuses = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  const priorities = ['all', 'low', 'medium', 'high'];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || order.priority === filterPriority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} />;
      case 'processing':
        return <AlertTriangle size={16} />;
      case 'shipped':
        return <Truck size={16} />;
      case 'delivered':
        return <CheckCircle size={16} />;
      case 'cancelled':
        return <XCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  const getStatusText = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#e74c3c';
      case 'medium':
        return '#f39c12';
      case 'low':
        return '#95a5a6';
      default:
        return '#95a5a6';
    }
  };

  const getOrderStats = () => {
    return {
      total: orders.length,
      pending: orders.filter(o => o.status === 'pending').length,
      processing: orders.filter(o => o.status === 'processing').length,
      shipped: orders.filter(o => o.status === 'shipped').length,
      delivered: orders.filter(o => o.status === 'delivered').length,
      totalRevenue: orders
        .filter(o => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.totalAmount, 0)
    };
  };

  const stats = getOrderStats();

  return (
    <div className="orders">
      <div className="orders-header">
        <div className="header-left">
          <h1>Order Management</h1>
          <p>Track and manage all customer orders across your business</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <Download size={16} />
            Export
          </button>
          <button className="btn btn-primary">
            <Plus size={16} />
            Create Order
          </button>
        </div>
      </div>

      <div className="orders-stats">
        <div className="stat-item">
          <span className="stat-label">Total Orders</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Pending</span>
          <span className="stat-value">{stats.pending}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Processing</span>
          <span className="stat-value">{stats.processing}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Shipped</span>
          <span className="stat-value">{stats.shipped}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Delivered</span>
          <span className="stat-value">{stats.delivered}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Total Revenue</span>
          <span className="stat-value">${stats.totalRevenue.toLocaleString()}</span>
        </div>
      </div>

      <div className="orders-filters">
        <div className="search-section">
          <div className="search-input-container">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search orders by number or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
        
        <div className="filter-section">
          <div className="filter-group">
            <label htmlFor="status-filter">Status:</label>
            <select
              id="status-filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Status' : getStatusText(status)}
                </option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label htmlFor="priority-filter">Priority:</label>
            <select
              id="priority-filter"
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              {priorities.map(priority => (
                <option key={priority} value={priority}>
                  {priority === 'all' ? 'All Priorities' : priority.charAt(0).toUpperCase() + priority.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <button className="btn btn-secondary">
            <Filter size={16} />
            More Filters
          </button>
        </div>
      </div>

      <div className="orders-table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Order Date</th>
              <th>Expected Delivery</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id} className="order-row">
                <td className="order-number-cell">
                  <span className="order-number">{order.orderNumber}</span>
                </td>
                <td className="customer-cell">
                  <div className="customer-info">
                    <span className="customer-name">{order.customer}</span>
                    <span className="customer-email">{order.customerEmail}</span>
                  </div>
                </td>
                <td className="items-cell">{order.items}</td>
                <td className="amount-cell">${order.totalAmount.toFixed(2)}</td>
                <td className="status-cell">
                  <div className={`status-badge status-${order.status}`}>
                    {getStatusIcon(order.status)}
                    <span>{getStatusText(order.status)}</span>
                  </div>
                </td>
                <td className="priority-cell">
                  <div 
                    className="priority-indicator"
                    style={{ backgroundColor: getPriorityColor(order.priority) }}
                  >
                    {order.priority.charAt(0).toUpperCase()}
                  </div>
                </td>
                <td>{order.orderDate}</td>
                <td>{order.expectedDelivery || '-'}</td>
                <td className="actions-cell">
                  <div className="action-buttons">
                    <button className="action-btn view-btn" title="View Details">
                      <Eye size={14} />
                    </button>
                    <button className="action-btn edit-btn" title="Edit Order">
                      <Edit size={14} />
                    </button>
                    <button className="action-btn track-btn" title="Track Order">
                      <Truck size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredOrders.length === 0 && (
        <div className="empty-state">
          <CheckCircle size={48} />
          <h3>No orders found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default Orders;
