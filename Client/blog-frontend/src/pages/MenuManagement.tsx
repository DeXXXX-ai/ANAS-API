import React from 'react';
import '../pages/styles/Menu.css';

const menuItems = [
  { name: 'Classic Cheeseburger', price: 12.99, status: 'Available' },
  { name: 'Fries', price: 3.99, status: 'Available' },
  { name: 'Veggie Burger', price: 11.49, status: 'Out of Stock' },
  { name: 'BBQ Chicken Sandwich', price: 13.99, status: 'Available' },
  { name: 'Caesar Salad', price: 9.99, status: 'Available' },
  { name: 'Truffle Mac & Cheese', price: 14.99, status: 'Available' },
];

const MenuManagement: React.FC = () => (
  <div className="container">
    <h1>Menu Management</h1>
    <p>View and manage current menu items. Update prices and availability as needed.</p>
    <table className="manager-table">
      <thead>
        <tr>
          <th>Menu Item Name</th>
          <th>Price ($)</th>
          <th>Availability Status</th>
        </tr>
      </thead>
      <tbody>
        {menuItems.map((item, idx) => (
          <tr key={idx}>
            <td>{item.name}</td>
            <td><span style={{fontWeight:'bold', color:'#b71c1c'}}>${item.price.toFixed(2)}</span></td>
            <td>
              {item.status === 'Available' ? (
                <span className="status-available">Available</span>
              ) : (
                <span className="status-out">Out of Stock</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default MenuManagement;
