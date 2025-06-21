import React from 'react';
import '../pages/styles/AboutSystem.css';

const AboutSystem: React.FC = () => (
  <div className="container">
    <h1>About Our System</h1>
    <p>
      Steakz is powered by a state-of-the-art Management Information System (MIS) integrating POS, DSS, and ERP modules. Our system ensures real-time data-driven decisions, ethical data handling, and operational efficiency. We leverage CRM, BI, and cloud-based analytics to deliver the best dining experience and business performance.
    </p>
    <ul>
      <li>POS: Fast, secure, and integrated ordering</li>
      <li>DSS: Live dashboards for management</li>
      <li>ERP: Inventory, staff, and supply chain automation</li>
      <li>CRM: Personalized customer engagement</li>
      <li>BI: Actionable insights and reporting</li>
      <li>Cloud: Secure, scalable, and always available</li>
    </ul>
    <h2>Our Values</h2>
    <ul>
      <li>Data-driven</li>
      <li>Ethical</li>
      <li>Efficient</li>
      <li>Transparent</li>
    </ul>
  </div>
);

export default AboutSystem;
