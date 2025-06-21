import React from 'react';
import '../pages/styles/Menu.css';

const todayOrders = 27;
const todayRevenue = 1342.75;
const sampleOrders = [
  { id: 'ORD-1001', date: '2025-06-06', customer: 'Alice Johnson', total: 56.25 },
  { id: 'ORD-1002', date: '2025-06-06', customer: 'Brian Lee', total: 78.50 },
  { id: 'ORD-1003', date: '2025-06-06', customer: 'Cynthia Wang', total: 42.00 },
  { id: 'ORD-1004', date: '2025-06-06', customer: 'David Kim', total: 120.00 },
  { id: 'ORD-1005', date: '2025-06-06', customer: 'Elena Garcia', total: 65.00 },
];

const OrderReports: React.FC = () => (
  <div className="container">
    <h1>Order Reports</h1>
    <p>Track daily order activity and revenue. Review individual order details below.</p>
    <div className="order-summary">
      <div><strong>Total Orders Today:</strong> {todayOrders}</div>
      <div><strong>Total Revenue Today:</strong> ${todayRevenue.toFixed(2)}</div>
    </div>
    <table className="manager-table">
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Date</th>
          <th>Customer Name</th>
          <th>Total Amount ($)</th>
        </tr>
      </thead>
      <tbody>
        {sampleOrders.map((order, idx) => (
          <tr key={idx}>
            <td>{order.id}</td>
            <td>{order.date}</td>
            <td>{order.customer}</td>
            <td>{order.total.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
    {/* Monthly Expenses and Financial Adviser Comments Section */}
    <div style={{marginTop: '2.5rem', padding: '1.5rem', background: '#f6f8fa', borderRadius: 12, boxShadow: '0 1px 6px #1976d222', maxWidth: 700, marginLeft: 'auto', marginRight: 'auto'}}>
      <h2 style={{color:'#1a237e', fontWeight:700, marginBottom:12}}>Monthly Expenses Overview</h2>
      <ul style={{fontSize:'1.08rem', color:'#333', marginBottom:18}}>
        <li><b>Food & Beverage Supplies:</b> $8,200</li>
        <li><b>Staff Salaries:</b> $12,500</li>
        <li><b>Utilities & Rent:</b> $4,100</li>
        <li><b>Marketing & Advertising:</b> $1,200</li>
        <li><b>Miscellaneous:</b> $650</li>
        <li style={{marginTop:8, fontWeight:600}}>Total Expenses: <span style={{color:'#b71c1c'}}>$26,650</span></li>
      </ul>
      <div style={{background:'#fffde7', borderRadius:8, padding:'1rem 1.2rem', border:'1.5px solid #ffe082', color:'#7b3f00', fontSize:'1.08rem'}}>
        <b>Financial Adviser Comments:</b>
        <ul style={{marginTop:8, marginBottom:0, paddingLeft:20}}>
          <li>"Consider negotiating with suppliers to reduce food costs by 5-10%."</li>
          <li>"Staff overtime increased this month; review scheduling for efficiency."</li>
          <li>"Utility costs are stable, but monitor for seasonal changes."</li>
          <li>"Marketing ROI is positive; consider increasing digital ad spend."</li>
          <li>"Overall, expenses are within budget, but keep an eye on miscellaneous spending."</li>
        </ul>
      </div>
    </div>
  </div>
);

export default OrderReports;
