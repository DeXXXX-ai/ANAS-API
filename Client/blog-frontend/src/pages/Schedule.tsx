import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const chefSchedules: Record<string, { branch: string; schedule: string[] }> = {
  'Pedro@chef.com': {
    branch: 'Steakz Downtown',
    schedule: [
      'Monday: 10:00 AM - 6:00 PM',
      'Wednesday: 2:00 PM - 10:00 PM',
      'Friday: 12:00 PM - 8:00 PM',
    ],
  },
  'Thiago@chef.com': {
    branch: 'Steakz Riverside',
    schedule: [
      'Tuesday: 9:00 AM - 5:00 PM',
      'Thursday: 1:00 PM - 9:00 PM',
      'Saturday: 3:00 PM - 11:00 PM',
    ],
  },
  'Yamale@chef.com': {
    branch: 'Steakz Uptown',
    schedule: [
      'Wednesday: 11:00 AM - 7:00 PM',
      'Friday: 4:00 PM - 12:00 AM',
      'Sunday: 10:00 AM - 6:00 PM',
    ],
  },
};

const Schedule: React.FC = () => {
  const { user } = useContext(AuthContext);
  if (!user || user.role !== 'CHEF') {
    return <div style={{color:'#b71c1c',textAlign:'center',marginTop:'48px',fontWeight:600,fontSize:'1.3rem'}}>Unauthorized: Chefs only.</div>;
  }
  const chef = chefSchedules[user.username];
  if (!chef) {
    return <div style={{color:'#b71c1c',textAlign:'center',marginTop:'48px',fontWeight:600,fontSize:'1.3rem'}}>No schedule found for this chef.</div>;
  }
  return (
    <div className="menu-page" style={{maxWidth:'600px',margin:'40px auto',background:'#fff',borderRadius:12,boxShadow:'0 2px 16px #0001',padding:'2rem'}}>
      <h2 style={{textAlign:'center',marginBottom:'2rem',fontWeight:700,letterSpacing:1}}>Chef Schedule</h2>
      <div style={{fontWeight:600,marginBottom:12}}>Branch: <span style={{color:'#3949ab'}}>{chef.branch}</span></div>
      <ul style={{listStyle:'none',padding:0}}>
        {chef.schedule.map((slot, idx) => (
          <li key={idx} style={{marginBottom:10,fontSize:'1.1rem',color:'#333',fontWeight:500}}>
            <span role="img" aria-label="clock" style={{marginRight:8}}>🕒</span>{slot}
          </li>
        ))}
      </ul>
      <div style={{marginTop:'2rem',color:'#888',fontSize:'1.05rem',textAlign:'center'}}>Contact your manager for schedule changes.</div>
    </div>
  );
};

export default Schedule;
