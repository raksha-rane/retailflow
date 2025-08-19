import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Download,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Star,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import './Suppliers.css';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  rating: number;
  status: 'active' | 'inactive' | 'pending';
  totalOrders: number;
  totalValue: number;
  lastOrder: string;
  paymentTerms: string;
}

const Suppliers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const suppliers: Supplier[] = [
    {
      id: '1',
      name: 'Apple Inc.',
      contactPerson: 'John Anderson',
      email: 'john.anderson@apple.com',
      phone: '+1 (555) 123-4567',
      address: 'One Apple Park Way, Cupertino, CA 95014',
      category: 'Electronics',
      rating: 4.8,
      status: 'active',
      totalOrders: 45,
      totalValue: 234567.89,
      lastOrder: '2024-01-15',
      paymentTerms: 'Net 30'
    },
    {
      id: '2',
      name: 'Samsung Corporation',
      contactPerson: 'Sarah Kim',
      email: 'sarah.kim@samsung.com',
      phone: '+1 (555) 987-6543',
      address: '1301 E Lookout Dr, Richardson, TX 75082',
      category: 'Electronics',
      rating: 4.6,
      status: 'active',
      totalOrders: 32,
      totalValue: 156789.45,
      lastOrder: '2024-01-14',
      paymentTerms: 'Net 45'
    },
    {
      id: '3',
      name: 'Logitech International',
      contactPerson: 'Mike Chen',
      email: 'mike.chen@logitech.com',
      phone: '+1 (555) 456-7890',
      address: '7700 Gateway Blvd, Newark, CA 94560',
      category: 'Accessories',
      rating: 4.4,
      status: 'active',
      totalOrders: 28,
      totalValue: 89234.67,
      lastOrder: '2024-01-12',
      paymentTerms: 'Net 30'
    },
    {
      id: '4',
      name: 'Sony Electronics',
      contactPerson: 'Emily Tanaka',
      email: 'emily.tanaka@sony.com',
      phone: '+1 (555) 321-9876',
      address: '16535 Via Esprillo, San Diego, CA 92127',
      category: 'Electronics',
      rating: 4.3,
      status: 'pending',
      totalOrders: 12,
      totalValue: 45678.90,
      lastOrder: '2024-01-10',
      paymentTerms: 'Net 60'
    },
    {
      id: '5',
      name: 'TechSupply Co.',
      contactPerson: 'David Rodriguez',
      email: 'david@techsupply.com',
      phone: '+1 (555) 654-3210',
      address: '2500 Tech Ave, Austin, TX 78741',
      category: 'Components',
      rating: 3.9,
      status: 'inactive',
      totalOrders: 8,
      totalValue: 23456.78,
      lastOrder: '2023-12-20',
      paymentTerms: 'Net 15'
    }
  ];

  const categories = ['all', 'Electronics', 'Accessories', 'Components', 'Services'];
  const statuses = ['all', 'active', 'inactive', 'pending'];

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || supplier.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || supplier.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle size={16} />;
      case 'inactive':
        return <AlertTriangle size={16} />;
      case 'pending':
        return <AlertTriangle size={16} />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < Math.floor(rating) ? '#f39c12' : 'none'}
        color="#f39c12"
      />
    ));
  };

  const getSupplierStats = () => {
    return {
      total: suppliers.length,
      active: suppliers.filter(s => s.status === 'active').length,
      pending: suppliers.filter(s => s.status === 'pending').length,
      inactive: suppliers.filter(s => s.status === 'inactive').length,
      totalValue: suppliers.reduce((sum, s) => sum + s.totalValue, 0),
      avgRating: suppliers.reduce((sum, s) => sum + s.rating, 0) / suppliers.length
    };
  };

  const stats = getSupplierStats();

  return (
    <div className="suppliers">
      <div className="suppliers-header">
        <div className="header-left">
          <h1>Supplier Management</h1>
          <p>Manage your supplier relationships and procurement processes</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <Download size={16} />
            Export
          </button>
          <button className="btn btn-primary">
            <Plus size={16} />
            Add Supplier
          </button>
        </div>
      </div>

      <div className="suppliers-stats">
        <div className="stat-item">
          <span className="stat-label">Total Suppliers</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Active</span>
          <span className="stat-value">{stats.active}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Pending</span>
          <span className="stat-value">{stats.pending}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Inactive</span>
          <span className="stat-value">{stats.inactive}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Total Value</span>
          <span className="stat-value">${stats.totalValue.toLocaleString()}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Avg Rating</span>
          <span className="stat-value">{stats.avgRating.toFixed(1)} ★</span>
        </div>
      </div>

      <div className="suppliers-filters">
        <div className="search-section">
          <div className="search-input-container">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search suppliers by name or contact person..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
        
        <div className="filter-section">
          <div className="filter-group">
            <label htmlFor="category-filter">Category:</label>
            <select
              id="category-filter"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
          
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
          
          <button className="btn btn-secondary">
            <Filter size={16} />
            More Filters
          </button>
        </div>
      </div>

      <div className="suppliers-grid">
        {filteredSuppliers.map((supplier) => (
          <div key={supplier.id} className="supplier-card">
            <div className="supplier-header">
              <div className="supplier-name-section">
                <h3 className="supplier-name">{supplier.name}</h3>
                <div className={`status-badge status-${supplier.status}`}>
                  {getStatusIcon(supplier.status)}
                  <span>{getStatusText(supplier.status)}</span>
                </div>
              </div>
              <div className="supplier-rating">
                <div className="stars">
                  {renderStars(supplier.rating)}
                </div>
                <span className="rating-text">{supplier.rating}</span>
              </div>
            </div>

            <div className="supplier-details">
              <div className="contact-info">
                <div className="contact-item">
                  <Mail size={14} />
                  <span>{supplier.contactPerson}</span>
                </div>
                <div className="contact-item">
                  <Phone size={14} />
                  <span>{supplier.phone}</span>
                </div>
                <div className="contact-item">
                  <MapPin size={14} />
                  <span>{supplier.address}</span>
                </div>
              </div>
              
              <div className="supplier-metrics">
                <div className="metric">
                  <span className="metric-label">Category</span>
                  <span className="metric-value">{supplier.category}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Total Orders</span>
                  <span className="metric-value">{supplier.totalOrders}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Total Value</span>
                  <span className="metric-value">${supplier.totalValue.toLocaleString()}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Last Order</span>
                  <span className="metric-value">{supplier.lastOrder}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Payment Terms</span>
                  <span className="metric-value">{supplier.paymentTerms}</span>
                </div>
              </div>
            </div>

            <div className="supplier-actions">
              <button className="action-btn edit-btn">
                <Edit size={14} />
                Edit
              </button>
              <button className="action-btn delete-btn">
                <Trash2 size={14} />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredSuppliers.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h3>No suppliers found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default Suppliers;
