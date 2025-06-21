import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../pages/styles/Menu.css';

const branches = [
  {
    name: 'Steakz Downtown',
    anniversary: '2025-09-15',
  },
  {
    name: 'Steakz Riverside',
    anniversary: '2025-11-03',
  },
  {
    name: 'Steakz Uptown',
    anniversary: '2025-07-22',
  },
];

const publicHolidays = [
  { date: '2025-01-01', name: "New Year's Day" },
  { date: '2025-04-18', name: 'Good Friday' },
  { date: '2025-05-01', name: 'Labour Day' },
  { date: '2025-07-04', name: 'Independence Day' },
  { date: '2025-12-25', name: 'Christmas Day' },
  { date: '2025-12-31', name: 'New Year’s Eve' },
];

const specialEvents = [
  { date: '2025-02-14', name: 'Valentine’s Day Dinner', branch: 'All' },
  { date: '2025-03-17', name: 'St. Patrick’s Day Green Menu', branch: 'Steakz Downtown' },
  { date: '2025-06-21', name: 'Summer Solstice BBQ', branch: 'Steakz Riverside' },
  { date: '2025-10-31', name: 'Halloween Costume Night', branch: 'Steakz Uptown' },
  { date: '2025-12-24', name: 'Christmas Eve Gala', branch: 'All' },
];

function getMonthName(month: number) {
  return new Date(2025, month, 1).toLocaleString('default', { month: 'long' });
}

const Calendar: React.FC = () => {
  const { user } = useContext(AuthContext);
  if (!user || !['ADMIN', 'MANAGER', 'CHEF'].includes(user.role)) {
    return <div style={{padding:40, textAlign:'center', color:'#b71c1c', fontWeight:700}}>Access Denied</div>;
  }

  // Gather all events for the year
  const events = [
    ...publicHolidays.map(e => ({ ...e, type: 'Public Holiday', branch: 'All' })),
    ...specialEvents.map(e => ({ ...e, type: 'Special Event' })),
    ...branches.map(b => ({ date: b.anniversary, name: `${b.name} Anniversary`, type: 'Anniversary', branch: b.name })),
  ];

  // Group by month
  const months = Array.from({ length: 12 }, (_, i) => i);
  const eventsByMonth = months.map(month => {
    const monthStr = (month + 1).toString().padStart(2, '0');
    return {
      month,
      events: events.filter(e => e.date.slice(5, 7) === monthStr),
    };
  });

  return (
    <div className="container">
      <h1 className="menu-title">Restaurant Yearly Calendar</h1>
      <p className="menu-subtitle">All special events, public holidays, and branch anniversaries</p>
      <div style={{display:'flex',flexWrap:'wrap',gap:24,justifyContent:'center'}}>
        {eventsByMonth.map(({ month, events }) => (
          <div key={month} style={{minWidth:260,background:'#fffbe7',borderRadius:12,padding:18,boxShadow:'0 2px 12px #1976d222',marginBottom:24}}>
            <h2 style={{color:'#1976d2',fontWeight:700,fontSize:'1.2rem',marginBottom:10}}>{getMonthName(month)}</h2>
            {events.length === 0 ? (
              <div style={{color:'#888',fontStyle:'italic'}}>No events</div>
            ) : (
              <ul style={{paddingLeft:18}}>
                {events.map((e, idx) => (
                  <li key={idx} style={{marginBottom:8}}>
                    <b>{e.date.slice(5)}:</b> {e.name} <span style={{color:'#888',fontSize:'0.95em'}}>({e.type}{e.branch && e.branch !== 'All' ? ` - ${e.branch}` : ''})</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
