import React from 'react';
import '../pages/styles/Menu.css';

// Demo data for candidate applications
const applications = [
  {
    id: 1,
    name: 'Sarah Williams',
    role: 'Chef',
    branch: 'Steakz Downtown',
    fitPercent: 92,
    summary: 'Experienced chef with 8 years in fine dining, specializes in steak and French cuisine.'
  },
  {
    id: 2,
    name: 'Michael Brown',
    role: 'Server',
    branch: 'Steakz Riverside',
    fitPercent: 78,
    summary: 'Energetic server with 3 years of experience, excellent customer service skills.'
  },
  {
    id: 3,
    name: 'Emily Chen',
    role: 'Hostess',
    branch: 'Steakz Uptown',
    fitPercent: 85,
    summary: 'Friendly hostess, fluent in three languages, strong organizational skills.'
  },
  {
    id: 4,
    name: 'Carlos Martinez',
    role: 'Sous Chef',
    branch: 'Steakz Downtown',
    fitPercent: 67,
    summary: 'Sous chef with 4 years of experience, strong in kitchen management.'
  },
  {
    id: 5,
    name: 'Ava Patel',
    role: 'Bartender',
    branch: 'Steakz Riverside',
    fitPercent: 88,
    summary: 'Certified bartender, creative with cocktails, 5 years in upscale bars.'
  },
];

const CandidatesApplications: React.FC = () => (
  <div className="container" style={{maxWidth:900,margin:'40px auto',background:'#fff',borderRadius:12,boxShadow:'0 2px 16px #0001',padding:'2.5rem'}}>
    <h1 style={{color:'#1a237e',fontWeight:800,marginBottom:24}}>Candidates Applications</h1>
    <p style={{marginBottom:28}}>Review job applications for all branches. See candidate fit percentage and details for each role.</p>
    <table className="manager-table" style={{marginBottom:32}}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Branch</th>
          <th>Fit (%)</th>
          <th>Summary</th>
        </tr>
      </thead>
      <tbody>
        {applications.map(app => (
          <tr key={app.id}>
            <td style={{fontWeight:600}}>{app.name}</td>
            <td>{app.role}</td>
            <td>{app.branch}</td>
            <td>
              <div style={{fontWeight:700, color: app.fitPercent >= 85 ? '#388e3c' : app.fitPercent >= 70 ? '#ffb300' : '#b71c1c'}}>
                {app.fitPercent}%
                <div style={{height:6,background:'#eee',borderRadius:4,marginTop:4}}>
                  <div style={{width:`${app.fitPercent}%`,height:6,background: app.fitPercent >= 85 ? '#388e3c' : app.fitPercent >= 70 ? '#ffb300' : '#b71c1c',borderRadius:4}}></div>
                </div>
              </div>
            </td>
            <td style={{fontSize:'0.98rem',color:'#555'}}>{app.summary}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <div style={{color:'#888',fontSize:'1.05rem'}}>Percentages are based on experience, skills, and role requirements.</div>
  </div>
);

export default CandidatesApplications;
