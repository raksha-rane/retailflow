import React from 'react';
import { AlertTriangle, XCircle, Clock } from 'lucide-react';
import './InventoryAlerts.css';

interface Alert {
  id: string;
  type: 'low-stock' | 'out-of-stock' | 'reorder';
  product: string;
  quantity: number;
  threshold: number;
  location: string;
  priority: 'high' | 'medium' | 'low';
}

const InventoryAlerts: React.FC = () => {
  const alerts: Alert[] = [
    {
      id: '1',
      type: 'out-of-stock',
      product: 'MacBook Air M2',
      quantity: 0,
      threshold: 5,
      location: 'Main Warehouse',
      priority: 'high'
    },
    {
      id: '2',
      type: 'low-stock',
      product: 'Samsung Galaxy Watch',
      quantity: 3,
      threshold: 10,
      location: 'Store A',
      priority: 'high'
    },
    {
      id: '3',
      type: 'low-stock',
      product: 'iPhone 15 Pro Case',
      quantity: 7,
      threshold: 15,
      location: 'Store B',
      priority: 'medium'
    },
    {
      id: '4',
      type: 'reorder',
      product: 'Wireless Earbuds',
      quantity: 12,
      threshold: 20,
      location: 'Main Warehouse',
      priority: 'medium'
    },
    {
      id: '5',
      type: 'low-stock',
      product: 'Gaming Mouse',
      quantity: 4,
      threshold: 12,
      location: 'Store C',
      priority: 'low'
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'out-of-stock':
        return <XCircle size={16} />;
      case 'low-stock':
        return <AlertTriangle size={16} />;
      case 'reorder':
        return <Clock size={16} />;
      default:
        return <AlertTriangle size={16} />;
    }
  };

  const getAlertClass = (type: string, priority: string) => {
    if (type === 'out-of-stock') return 'alert-critical';
    if (priority === 'high') return 'alert-high';
    if (priority === 'medium') return 'alert-medium';
    return 'alert-low';
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'out-of-stock':
        return 'Out of Stock';
      case 'low-stock':
        return 'Low Stock';
      case 'reorder':
        return 'Reorder Point';
      default:
        return type;
    }
  };

  return (
    <div className="inventory-alerts card">
      <div className="alerts-header">
        <h3>Inventory Alerts</h3>
        <span className="alert-count">{alerts.length}</span>
      </div>
      
      <div className="alerts-list">
        {alerts.map((alert) => (
          <div key={alert.id} className={`alert-item ${getAlertClass(alert.type, alert.priority)}`}>
            <div className="alert-icon">
              {getIcon(alert.type)}
            </div>
            <div className="alert-content">
              <div className="alert-main">
                <h4 className="alert-product">{alert.product}</h4>
                <span className="alert-type">{getTypeLabel(alert.type)}</span>
              </div>
              <div className="alert-details">
                <span className="alert-quantity">
                  {alert.quantity} units • {alert.location}
                </span>
                <span className="alert-threshold">
                  Threshold: {alert.threshold}
                </span>
              </div>
            </div>
            <button className="alert-action">
              Reorder
            </button>
          </div>
        ))}
      </div>
      
      <div className="alerts-footer">
        <button className="btn btn-primary btn-sm">Manage All Alerts</button>
      </div>
    </div>
  );
};

export default InventoryAlerts;
