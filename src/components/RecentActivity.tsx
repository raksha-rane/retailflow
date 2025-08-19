import React from 'react';
import { Package, ShoppingCart, Truck, AlertTriangle } from 'lucide-react';
import './RecentActivity.css';

interface ActivityItem {
  id: string;
  type: 'order' | 'stock' | 'supplier' | 'alert';
  message: string;
  time: string;
  status?: 'success' | 'warning' | 'error';
}

const RecentActivity: React.FC = () => {
  const activities: ActivityItem[] = [
    {
      id: '1',
      type: 'order',
      message: 'New order #1247 received from Customer ABC',
      time: '2 minutes ago',
      status: 'success'
    },
    {
      id: '2',
      type: 'stock',
      message: 'Stock updated for iPhone 15 Pro - 25 units added',
      time: '15 minutes ago'
    },
    {
      id: '3',
      type: 'alert',
      message: 'Low stock alert: Samsung Galaxy Watch - 3 units left',
      time: '1 hour ago',
      status: 'warning'
    },
    {
      id: '4',
      type: 'supplier',
      message: 'New shipment received from TechSupply Co.',
      time: '2 hours ago',
      status: 'success'
    },
    {
      id: '5',
      type: 'order',
      message: 'Order #1246 has been shipped',
      time: '3 hours ago'
    },
    {
      id: '6',
      type: 'alert',
      message: 'Product "MacBook Air M2" is out of stock',
      time: '4 hours ago',
      status: 'error'
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <ShoppingCart size={16} />;
      case 'stock':
        return <Package size={16} />;
      case 'supplier':
        return <Truck size={16} />;
      case 'alert':
        return <AlertTriangle size={16} />;
      default:
        return <Package size={16} />;
    }
  };

  const getStatusClass = (status?: string) => {
    switch (status) {
      case 'success':
        return 'status-success';
      case 'warning':
        return 'status-warning';
      case 'error':
        return 'status-error';
      default:
        return '';
    }
  };

  return (
    <div className="recent-activity card">
      <div className="activity-header">
        <h3>Recent Activity</h3>
        <button className="btn btn-secondary btn-sm">View All</button>
      </div>
      
      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className={`activity-item ${getStatusClass(activity.status)}`}>
            <div className="activity-icon">
              {getIcon(activity.type)}
            </div>
            <div className="activity-content">
              <p className="activity-message">{activity.message}</p>
              <span className="activity-time">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
