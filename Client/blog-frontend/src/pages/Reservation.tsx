import React, { useState } from 'react';
import '../pages/styles/Reservation.css';
import { createReservation } from '../services/api';

const Reservation: React.FC = () => {
  const branches = [
    'Steakz Downtown',
    'Steakz Riverside',
    'Steakz Uptown',
  ];

  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [email, setEmail] = useState('');
  const [branch, setBranch] = useState(branches[0]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    // Simple email regex
    return /^\S+@\S+\.\S+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validate all required fields
    if (!email || !date || !time || !guests || !branch) {
      setError('All fields are required.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (guests < 1) {
      setError('Number of guests must be at least 1.');
      return;
    }

    try {
      await createReservation({
        userEmail: email,
        branch,
        date,
        time,
        guests,
      });
      setSuccess(true);
      setName('');
      setDate('');
      setTime('');
      setGuests(2);
      setEmail('');
      setBranch(branches[0]);
    } catch (err: any) {
      // Show backend error if available
      if (err.response && err.response.data && err.response.data.message) {
        setError('Backend: ' + err.response.data.message);
      } else if (err.message) {
        setError('Error: ' + err.message);
      } else {
        setError('Failed to submit reservation.');
      }
    }
  };

  return (
    <div className="container">
      <h1>Reservation</h1>
      <form className="reservation-form" onSubmit={handleSubmit}>
        <label htmlFor="reservation-branch">Choose Branch</label>
        <select
          id="reservation-branch"
          value={branch}
          onChange={e => setBranch(e.target.value)}
          required
          style={{marginBottom:12}}
        >
          {branches.map((b, idx) => (
            <option key={idx} value={b}>{b}</option>
          ))}
        </select>
        {/* <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        /> */}
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />
        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
          required
        />
        <input
          type="number"
          min={1}
          max={20}
          value={guests}
          onChange={e => setGuests(Number(e.target.value))}
          required
        />
        <label htmlFor="reservation-email">Email Address</label>
        <input
          id="reservation-email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />
        <button type="submit">Book Now</button>
      </form>
      {success && (
        <div className="success">Reservation submitted! (Demo only)</div>
      )}
      {error && <div className="error">{error}</div>}
    </div>
  );
};

export default Reservation;
