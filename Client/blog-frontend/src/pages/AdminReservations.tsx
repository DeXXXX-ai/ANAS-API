import React, { useEffect, useState } from 'react';
import { getAllReservations } from '../services/api';

interface Reservation {
  id: number;
  userEmail: string;
  branch: string;
  date: string;
  time: string;
  guests: number;
  createdAt: string;
}

const AdminReservations: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAllReservations()
      .then(data => {
        setReservations(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load reservations');
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{padding:32}}>Loading reservations...</div>;
  if (error) return <div style={{color:'#b71c1c',padding:32}}>{error}</div>;

  return (
    <div className="container" style={{padding:32}}>
      <h1 style={{color:'#7b3f00',fontWeight:800,marginBottom:24}}>All Reservations</h1>
      {reservations.length === 0 ? (
        <div>No reservations found.</div>
      ) : (
        <table style={{width:'100%',borderCollapse:'collapse',background:'#fff',boxShadow:'0 2px 12px #7b3f0022'}}>
          <thead>
            <tr style={{background:'#f5f7fa'}}>
              <th style={{padding:12,borderBottom:'2px solid #e0e0e0'}}>User Email</th>
              <th style={{padding:12,borderBottom:'2px solid #e0e0e0'}}>Branch</th>
              <th style={{padding:12,borderBottom:'2px solid #e0e0e0'}}>Date</th>
              <th style={{padding:12,borderBottom:'2px solid #e0e0e0'}}>Time</th>
              <th style={{padding:12,borderBottom:'2px solid #e0e0e0'}}>Guests</th>
              <th style={{padding:12,borderBottom:'2px solid #e0e0e0'}}>Created At</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map(r => (
              <tr key={r.id}>
                <td style={{padding:10,borderBottom:'1px solid #eee'}}>{r.userEmail}</td>
                <td style={{padding:10,borderBottom:'1px solid #eee'}}>{r.branch}</td>
                <td style={{padding:10,borderBottom:'1px solid #eee'}}>{r.date}</td>
                <td style={{padding:10,borderBottom:'1px solid #eee'}}>{r.time}</td>
                <td style={{padding:10,borderBottom:'1px solid #eee'}}>{r.guests}</td>
                <td style={{padding:10,borderBottom:'1px solid #eee'}}>{new Date(r.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminReservations;
