import React from 'react';
import insightsData from '../data/insights.json';
import '../pages/styles/Insights.css';

const Insights: React.FC = () => (
  <div className="container">
    <h1>Insights</h1>
    <div className="insights-list">
      {insightsData.reports.map((report) => (
        <div className="insight-card" key={report.id}>
          <h2>{report.title}</h2>
          <p>{report.summary}</p>
          <div className="insight-meta">
            <span>{report.date}</span>
          </div>
        </div>
      ))}
      <div className="testimonials">
        <h2>Customer Testimonials</h2>
        {insightsData.testimonials.map((t, i) => (
          <blockquote key={i}>{t}</blockquote>
        ))}
      </div>
    </div>
  </div>
);

export default Insights;
