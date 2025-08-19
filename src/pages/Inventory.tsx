import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload,
  Edit,
  Trash2,
  Package,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import './Inventory.css';

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  supplier: string;
  quantity: number;
  reorderPoint: number;
  unitPrice: number;
  location: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
  lastUpdated: string;
}

const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const products: Product[] = [
    {
      id: '1',
      name: 'iPhone 15 Pro',
      sku: 'IPH15P-128-BLK',
      category: 'Electronics',
      supplier: 'Apple Inc.',
      quantity: 45,
      reorderPoint: 20,
      unitPrice: 999.00,
      location: 'A-1-001',
      status: 'in-stock',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Samsung Galaxy Watch',
      sku: 'SGW-46-SLV',
      category: 'Electronics',
      supplier: 'Samsung Corp.',
      quantity: 3,
      reorderPoint: 10,
      unitPrice: 329.99,
      location: 'A-2-003',
      status: 'low-stock',
      lastUpdated: '2024-01-14'
    },
    {
      id: '3',
      name: 'MacBook Air M2',
      sku: 'MBA-M2-13-SLV',
      category: 'Electronics',
      supplier: 'Apple Inc.',
      quantity: 0,
      reorderPoint: 5,
      unitPrice: 1199.00,
      location: 'A-1-002',
      status: 'out-of-stock',
      lastUpdated: '2024-01-12'
    },
    {
      id: '4',
      name: 'Gaming Mouse RGB',
      sku: 'GM-RGB-001',
      category: 'Accessories',
      supplier: 'Logitech',
      quantity: 67,
      reorderPoint: 25,
      unitPrice: 79.99,
      location: 'B-1-005',
      status: 'in-stock',
      lastUpdated: '2024-01-15'
    },
    {
      id: '5',
      name: 'Wireless Earbuds',
      sku: 'WE-BT-001',
      category: 'Electronics',
      supplier: 'Sony Electronics',
      quantity: 12,
      reorderPoint: 20,
      unitPrice: 149.99,
      location: 'A-3-007',
      status: 'low-stock',
      lastUpdated: '2024-01-13'
    }
  ];

  const categories = ['all', 'Electronics', 'Accessories', 'Clothing', 'Home & Garden'];
  const statuses = ['all', 'in-stock', 'low-stock', 'out-of-stock'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <CheckCircle size={16} className="status-icon-success" />;
      case 'low-stock':
        return <AlertTriangle size={16} className="status-icon-warning" />;
      case 'out-of-stock':
        return <Package size={16} className="status-icon-danger" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'in-stock':
        return 'In Stock';
      case 'low-stock':
        return 'Low Stock';
      case 'out-of-stock':
        return 'Out of Stock';
      default:
        return status;
    }
  };

  return (
    <div className="inventory">
      <div className="inventory-header">
        <div className="header-left">
          <h1>Inventory Management</h1>
          <p>Manage your product inventory across all locations</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <Upload size={16} />
            Import
          </button>
          <button className="btn btn-secondary">
            <Download size={16} />
            Export
          </button>
          <button className="btn btn-primary">
            <Plus size={16} />
            Add Product
          </button>
        </div>
      </div>

      <div className="inventory-filters">
        <div className="search-section">
          <div className="search-input-container">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search products by name or SKU..."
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

      <div className="inventory-stats">
        <div className="stat-item">
          <span className="stat-label">Total Products</span>
          <span className="stat-value">{products.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">In Stock</span>
          <span className="stat-value">{products.filter(p => p.status === 'in-stock').length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Low Stock</span>
          <span className="stat-value">{products.filter(p => p.status === 'low-stock').length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Out of Stock</span>
          <span className="stat-value">{products.filter(p => p.status === 'out-of-stock').length}</span>
        </div>
      </div>

      <div className="inventory-table-container">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Supplier</th>
              <th>Quantity</th>
              <th>Reorder Point</th>
              <th>Unit Price</th>
              <th>Location</th>
              <th>Status</th>
              <th>Last Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className={`product-row status-${product.status}`}>
                <td className="product-cell">
                  <div className="product-info">
                    <span className="product-name">{product.name}</span>
                  </div>
                </td>
                <td className="sku-cell">{product.sku}</td>
                <td>{product.category}</td>
                <td>{product.supplier}</td>
                <td className="quantity-cell">
                  <span className={`quantity ${product.status}`}>
                    {product.quantity}
                  </span>
                </td>
                <td>{product.reorderPoint}</td>
                <td className="price-cell">${product.unitPrice.toFixed(2)}</td>
                <td>{product.location}</td>
                <td className="status-cell">
                  <div className={`status-badge status-${product.status}`}>
                    {getStatusIcon(product.status)}
                    <span>{getStatusText(product.status)}</span>
                  </div>
                </td>
                <td>{product.lastUpdated}</td>
                <td className="actions-cell">
                  <div className="action-buttons">
                    <button className="action-btn edit-btn" title="Edit">
                      <Edit size={14} />
                    </button>
                    <button className="action-btn delete-btn" title="Delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="empty-state">
          <Package size={48} />
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default Inventory;
