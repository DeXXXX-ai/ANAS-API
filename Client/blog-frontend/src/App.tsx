import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Menu from './pages/Menu';
import Reservation from './pages/Reservation';
import Insights from './pages/Insights';
import Dashboard from './pages/Dashboard';
import AboutSystem from './pages/AboutSystem';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProtectedRoute from './components/common/ProtectedRoute';
import InventoryManagement from './pages/InventoryManagement';
import EmployeeScheduling from './pages/EmployeeScheduling';
import OrderReports from './pages/OrderReports';
import SupplierContacts from './pages/SupplierContacts';
import MenuManagement from './pages/MenuManagement';
import AdminAccess from './pages/AdminAccess';
import Orders from './pages/Orders';
import AdvertisementPlans from './pages/AdvertisementPlans';
import Branches from './pages/Branches';
import BranchesManager from './pages/BranchesManager';
import AdminReservations from './pages/AdminReservations';
import Schedule from './pages/Schedule';
import ChefPost from './pages/ChefPost';
import EmployeesComments from './pages/EmployeesComments';
import CandidatesApplications from './pages/CandidatesApplications';
import { AuthContext } from './context/AuthContext';
import './index.css';
import Calendar from './pages/Calendar';

const App: React.FC = () => {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/dashboard" element={
          <ProtectedRoute adminOnly>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/about-system" element={<AboutSystem />} />
        {(!user || user.role === 'WRITER') && (
          <Route path="/branches" element={<Branches />} />
        )}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/inventory-management" element={<ProtectedRoute managerOnly><InventoryManagement /></ProtectedRoute>} />
        <Route path="/employee-scheduling" element={<ProtectedRoute managerOnly><EmployeeScheduling /></ProtectedRoute>} />
        <Route path="/order-reports" element={<ProtectedRoute managerOnly><OrderReports /></ProtectedRoute>} />
        <Route path="/supplier-contacts" element={<ProtectedRoute managerOnly><SupplierContacts /></ProtectedRoute>} />
        <Route path="/menu-management" element={<ProtectedRoute managerOnly><MenuManagement /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute chefOnly><Orders /></ProtectedRoute>} />
        <Route path="/advertisement-plans" element={<ProtectedRoute><AdvertisementPlans /></ProtectedRoute>} />
        {user && (user.username === 'anaslouhichi@admin.gov' || user.role === 'ADMIN') && (
          <Route path="/admin-access" element={<ProtectedRoute adminOnly><AdminAccess /></ProtectedRoute>} />
        )}
        {user && (user.username === 'anaslouhichi@admin.gov' || user.role === 'ADMIN') && (
          <Route path="/branches" element={<ProtectedRoute adminOnly><Branches /></ProtectedRoute>} />
        )}
        {user && user.role === 'MANAGER' && (
          <Route path="/branches-manager" element={<ProtectedRoute managerOnly><BranchesManager /></ProtectedRoute>} />
        )}
        <Route path="/admin-reservations" element={
          <ProtectedRoute adminOnly>
            <AdminReservations />
          </ProtectedRoute>
        } />
        {user && (user.username === 'anaslouhichi@admin.gov' || user.role === 'ADMIN') && (
          <Route path="/admin-reservations" element={<ProtectedRoute adminOnly><AdminReservations /></ProtectedRoute>} />
        )}
        <Route path="/schedule" element={<ProtectedRoute chefOnly><Schedule /></ProtectedRoute>} />
        <Route path="/chef-post" element={<ProtectedRoute chefOnly><ChefPost /></ProtectedRoute>} />
        <Route path="/employees-comments" element={<ProtectedRoute managerOnly><EmployeesComments /></ProtectedRoute>} />
        {user && user.role === 'MANAGER' && (
          <Route path="/candidates-applications" element={<ProtectedRoute managerOnly><CandidatesApplications /></ProtectedRoute>} />
        )}
        {/* Manager, Admin, Chef: Calendar page */}
        <Route path="/calendar" element={
          (user && ['ADMIN','MANAGER','CHEF'].includes(user.role)) ? <Calendar /> : <Navigate to="/" />
        } />
      </Routes>
    </Router>
  );
};

export default App;

// TODO: Students - Complete the routing setup by:
// 1. Implementing the MyPosts page (/my-posts) to show the logged-in user's posts
// 2. Adding protected route logic to restrict access to certain routes based on user role
// 3. Adding a 404 page for invalid routes

