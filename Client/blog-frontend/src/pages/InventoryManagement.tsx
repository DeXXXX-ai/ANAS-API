import React from 'react';
import '../pages/styles/Menu.css';

const inventory = [
  { name: 'Atlantic Salmon', quantity: 48, unit: 'lbs', price: 12.5, reorder: 10 },
  { name: 'Truffle Cream', quantity: 15, unit: 'oz', price: 18.0, reorder: 5 },
  { name: 'Wagyu Beef', quantity: 22, unit: 'lbs', price: 39.0, reorder: 6 },
  { name: 'Brioche Buns', quantity: 120, unit: 'units', price: 0.85, reorder: 30 },
  { name: 'Caviar', quantity: 8, unit: 'oz', price: 95.0, reorder: 2 },
  { name: 'Yuzu Zest', quantity: 10, unit: 'oz', price: 7.5, reorder: 3 },
  { name: 'Ribeye Cuts', quantity: 30, unit: 'lbs', price: 21.0, reorder: 8 },
  { name: 'Filet Tenderloin', quantity: 18, unit: 'lbs', price: 28.0, reorder: 5 },
  { name: 'Romaine Lettuce', quantity: 40, unit: 'heads', price: 1.9, reorder: 10 },
  { name: 'Parmesan', quantity: 12, unit: 'lbs', price: 9.5, reorder: 4 },
];

const InventoryManagement: React.FC = () => (
  <div className="container">
    <h1>Inventory Management</h1>
    <p>Monitor and manage your restaurant's inventory levels. Ensure all items are well-stocked and reorder as needed.</p>
    <table className="manager-table">
      <thead>
        <tr>
          <th>Ingredient Name</th>
          <th>Quantity in Stock</th>
          <th>Unit</th>
          <th>Unit Price ($)</th>
          <th>Reorder Level</th>
        </tr>
      </thead>
      <tbody>
        {inventory.map((item, idx) => (
          <tr key={idx}>
            <td>{item.name}</td>
            <td>{item.quantity}</td>
            <td>{item.unit}</td>
            <td>{item.price.toFixed(2)}</td>
            <td>{item.reorder}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default InventoryManagement;
