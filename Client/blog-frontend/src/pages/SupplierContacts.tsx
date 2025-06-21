import React from 'react';
import '../pages/styles/Menu.css';

const suppliers = [
  { name: 'FreshMeats Ltd.', contact: 'Linda Brown', phone: '555-123-4567', email: 'linda@freshmeats.com' },
  { name: 'Bun Bakers Co.', contact: 'Tom Baker', phone: '555-987-6543', email: 'tom@bunbakers.com' },
  { name: 'GreenLeaf Produce', contact: 'Samantha Green', phone: '555-555-1212', email: 'sam@greenleaf.com' },
];

const SupplierContacts: React.FC = () => (
  <div className="container">
    <h1>Supplier Contacts</h1>
    <p>Contact information for key suppliers. Keep this list up to date for smooth supply chain management.</p>
    <div className="supplier-list">
      {suppliers.map((s, idx) => (
        <div className="supplier-card" key={idx}>
          <h3>{s.name}</h3>
          <div className="supplier-contact-row"><span className="icon">👤</span>{s.contact}</div>
          <div className="supplier-contact-row"><span className="icon">📞</span>{s.phone}</div>
          <div className="supplier-contact-row"><span className="icon">✉️</span>{s.email}</div>
        </div>
      ))}
    </div>
  </div>
);

export default SupplierContacts;
