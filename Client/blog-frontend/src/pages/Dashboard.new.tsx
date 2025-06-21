import React from 'react';
import dashboardData from '../data/dashboard.json';
import '../pages/styles/Dashboard.css';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const mockRevenue = {
  total: 12450.0,
  label: 'This Month',
  trend: [
    { date: '2025-06-01', value: 400 },
    { date: '2025-06-02', value: 600 },
    { date: '2025-06-03', value: 800 },
    { date: '2025-06-04', value: 1200 },
    { date: '2025-06-05', value: 1500 },
    { date: '2025-06-06', value: 1800 },
    { date: '2025-06-07', value: 2200 },
    { date: '2025-06-08', value: 2500 },
    { date: '2025-06-09', value: 2450 },
    { date: '2025-06-10', value: 2500 },
  ]
};

const revenueData = {
  labels: mockRevenue.trend.map(d => d.date.slice(5)),
  datasets: [
    {
      label: 'Revenue',
      data: mockRevenue.trend.map(d => d.value),
      fill: true,
      backgroundColor: 'rgba(33, 150, 243, 0.1)',
      borderColor: '#2196f3',
      tension: 0.3,
      pointRadius: 4,
      pointBackgroundColor: '#2196f3',
    },
  ],
};

const revenueOptions = {
  responsive: true,
  plugins: {
    legend: { display: false },
    title: { display: false },
    tooltip: { mode: 'index' as const, intersect: false },
  },
  scales: {
    x: {
      grid: { display: false },
      title: { display: false },
    },
    y: {
      grid: { color: '#e3e3e3' },
      beginAtZero: true,
      title: { display: false },
    },
  },
};

const Dashboard: React.FC = () => (
  <div className="container">
    <h1>Management Dashboard</h1>
    <div className="dashboard-revenue-card">
      <div className="revenue-header">
        <div>
          <div className="revenue-label">Revenue</div>
          <div className="revenue-total">${mockRevenue.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
          <div className="revenue-period">{mockRevenue.label}</div>
        </div>
        <div className="revenue-chart-wrapper">
          <Line data={revenueData} options={revenueOptions} height={60} />
        </div>
      </div>
    </div>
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
