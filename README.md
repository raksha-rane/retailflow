# 📦 RetailFlow - Inventory Management System

> **Modern inventory management solution built with React.js, TypeScript, and designed for scalability**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-blue.svg)
![Build Status](https://img.shields.io/badge/build-passing-green.svg)

## 🚀 **Features**

### ✅ **Currently Implemented (Frontend Complete)**
- 🔐 **Authentication System** - Login/Signup with JWT tokens
- 📊 **Dashboard** - Real-time analytics with Chart.js integration
- 📦 **Inventory Management** - Product tracking with search/filter
- 🛒 **Order Processing** - Order management and status tracking
- 🏢 **Supplier Management** - Vendor relationships and performance
- 📈 **Reports & Analytics** - Comprehensive business insights
- 📱 **Responsive Design** - Mobile-first approach
- 🎨 **Modern UI/UX** - Professional SaaS application design

### 🔄 **In Development**
- 🔧 **Backend API** - Python/Flask + PostgreSQL
- ☁️ **Production Deployment** - Vercel + Railway/Supabase
- 🔍 **Google OAuth** - Social authentication
- 📧 **Email Notifications** - Automated alerts and reports
- 🔔 **Real-time Updates** - Live inventory tracking

## 🛠️ **Tech Stack**

### **Frontend (Production Ready)**
- **React 18.2** - Modern React with functional components
- **TypeScript** - Type-safe development
- **React Router DOM** - Client-side routing
- **Chart.js** - Interactive data visualization
- **Axios** - HTTP client for API calls
- **Lucide React** - Modern icon library
- **CSS3** - Custom responsive styling

### **Backend (In Development)**
- **Python/Flask** - RESTful API server
- **PostgreSQL** - Primary database
- **JWT Authentication** - Secure token-based auth
- **SQLAlchemy** - Database ORM

### **Infrastructure**
- **Vercel** - Frontend deployment
- **Railway/Supabase** - Backend + Database hosting
- **Cloudinary** - Image storage and optimization

## 🚦 **Getting Started**

### **Prerequisites**
- Node.js (v16+ recommended)
- npm or yarn
- Git

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/raksharane/retailflow.git
   cd retailflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### **Available Scripts**

```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run test suite
npm run eject      # Eject from Create React App (not recommended)
```

## 📁 **Project Structure**

```
retailflow/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── StatsCard.tsx
│   │   └── ChartCard.tsx
│   ├── pages/              # Main application pages
│   │   ├── Dashboard.tsx
│   │   ├── Inventory.tsx
│   │   ├── Orders.tsx
│   │   ├── Suppliers.tsx
│   │   ├── Reports.tsx
│   │   ├── LandingPage.tsx
│   │   ├── LoginPage.tsx
│   │   └── SignupPage.tsx
│   ├── context/            # React Context providers
│   │   └── AuthContext.tsx
│   ├── services/           # API services
│   │   └── authService.ts
│   ├── types/              # TypeScript type definitions
│   │   └── auth.ts
│   ├── App.tsx             # Main application component
│   └── index.tsx           # Application entry point
├── package.json
└── README.md
```

## 🔐 **Authentication Flow**

```mermaid
graph TD
    A[User visits app] --> B{Authenticated?}
    B -->|No| C[Redirect to Landing Page]
    C --> D[Login/Signup]
    D --> E[JWT Token Generated]
    E --> F[Access Dashboard]
    B -->|Yes| F
    F --> G[Protected Routes Available]
```

## 📊 **Current Development Status**

| Component | Status | Completion |
|-----------|--------|------------|
| 🎨 Frontend UI | ✅ Complete | 100% |
| 🔐 Authentication | ✅ Complete | 100% |
| 📱 Responsive Design | ✅ Complete | 100% |
| 🔧 Backend API | 🔄 In Progress | 0% |
| 🗄️ Database | 🔄 Planned | 0% |
| ☁️ Deployment | 🔄 Planned | 0% |

**Overall Project: ~70% Complete**

## 🚀 **Deployment**

### **Frontend (Ready for Production)**
```bash
# Build for production
npm run build

# Deploy to Vercel
vercel --prod
```

### **Backend (Coming Soon)**
```bash
# Will be deployed to Railway/Supabase
# Full deployment guide coming soon
```

## 🔮 **Roadmap**

### **Phase 1: Backend Development** (Current)
- [ ] Flask API setup with PostgreSQL
- [ ] Authentication endpoints
- [ ] CRUD operations for inventory/orders/suppliers
- [ ] Analytics and reporting APIs

### **Phase 2: Production Deployment**
- [ ] Environment configuration
- [ ] Database hosting setup
- [ ] CI/CD pipeline
- [ ] Domain and SSL configuration

### **Phase 3: Advanced Features**
- [ ] Real-time notifications
- [ ] Advanced analytics
- [ ] Mobile app (React Native)
- [ ] Multi-tenant support

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 **Contributing**

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 **Contact**

**Raksha Rane** - [GitHub Profile](https://github.com/raksha-rane)

Project Link: [https://github.com/raksha-rane/retailflow](https://github.com/raksharane/retailflow)

---

⭐ **Star this repository if you find it helpful!**
