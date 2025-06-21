import React from 'react';
import '../pages/styles/Menu.css';

const sampleSchedule = [
  { name: 'Sarah Lee', role: 'Server', day: 'Monday', shift: '10:00 AM - 4:00 PM' },
  { name: 'John Smith', role: 'Chef', day: 'Tuesday', shift: '2:00 PM - 10:00 PM' },
  { name: 'Emily Clark', role: 'Hostess', day: 'Wednesday', shift: '4:00 PM - 10:00 PM' },
  { name: 'Carlos Diaz', role: 'Sous Chef', day: 'Thursday', shift: '10:00 AM - 6:00 PM' },
  { name: 'Priya Patel', role: 'Bartender', day: 'Friday', shift: '5:00 PM - 12:00 AM' },
  { name: 'Anas Louhichi', role: 'Manager', day: 'Monday', shift: '9:00 AM - 5:00 PM' },
  { name: 'Linda Brown', role: 'Dishwasher', day: 'Saturday', shift: '6:00 PM - 1:00 AM' },
  { name: 'Tom Baker', role: 'Line Cook', day: 'Sunday', shift: '2:00 PM - 10:00 PM' },
  { name: 'Samantha Green', role: 'Hostess', day: 'Friday', shift: '4:00 PM - 11:00 PM' },
  { name: 'David Kim', role: 'Server', day: 'Saturday', shift: '12:00 PM - 8:00 PM' },
  { name: 'Elena Garcia', role: 'Dishwasher', day: 'Tuesday', shift: '5:00 PM - 12:00 AM' },
  { name: 'Brian Lee', role: 'Line Cook', day: 'Thursday', shift: '10:00 AM - 6:00 PM' },
  { name: 'Cynthia Wang', role: 'Bartender', day: 'Sunday', shift: '6:00 PM - 1:00 AM' },
];

const roleColors: Record<string, string> = {
  'Server': 'role-Server',
  'Chef': 'role-Chef',
  'Host': 'role-Host',
  'Hostess': 'role-Hostess',
  'Sous Chef': 'role-Sous',
  'Bartender': 'role-Bartender',
  'Manager': 'role-Manager',
  'Dishwasher': 'role-Dishwasher',
  'Line Cook': 'role-LineCook',
};

const EmployeeScheduling: React.FC = () => (
  <div className="container">
    <h1>Employee Scheduling</h1>
    <p>View and manage weekly employee shifts. Ensure all roles are covered for smooth restaurant operations.</p>
    <table className="manager-table">
      <thead>
        <tr>
          <th>Employee Name</th>
          <th>Role</th>
          <th>Day of the Week</th>
          <th>Shift Time</th>
        </tr>
      </thead>
      <tbody>
        {sampleSchedule.map((row, idx) => (
          <tr key={idx}>
            <td>{row.name}</td>
            <td><span className={`role-badge ${roleColors[row.role] || ''}`}>{row.role}</span></td>
            <td>{row.day}</td>
            <td>{row.shift}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default EmployeeScheduling;
