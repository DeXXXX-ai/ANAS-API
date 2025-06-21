import React from 'react';
import dashboardData from '../data/dashboard.json';
import '../pages/styles/Dashboard.css';

const Dashboard: React.FC = () => (
  <div className="container">
    <h1>Dashboard</h1>
    <div className="dashboard-cards">
      <div className="dashboard-card">
        <h2>Inventory</h2>
        <p>Stocked Items: {dashboardData.inventory.stocked}</p>
        <p>Low Stock: {dashboardData.inventory.lowStock}</p>
      </div>
      <div className="dashboard-card">
        <h2>Staff Efficiency</h2>
        <p>Avg. Orders/Hour: {dashboardData.staff.avgOrdersPerHour}</p>
        <p>Top Performer: {dashboardData.staff.topPerformer}</p>
      </div>
      <div className="dashboard-card">
        <h2>Live Analytics</h2>
        <p>Today's Orders: {dashboardData.analytics.todaysOrders}</p>
        <p>Revenue: ${dashboardData.analytics.revenue}</p>
      </div>
    </div>
  </div>
);

export default Dashboard;
