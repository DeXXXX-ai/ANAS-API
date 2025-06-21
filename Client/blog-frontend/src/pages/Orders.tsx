import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../pages/styles/Menu.css';

const chefOrders = [
  { id: 1, item: 'Ribeye Steak', status: 'To be prepared' },
  { id: 2, item: 'Filet Mignon', status: 'Ready' },
  { id: 3, item: 'T-Bone Steak', status: 'Sent back: missing side' },
  { id: 4, item: 'Sirloin', status: 'To be prepared' },
  { id: 5, item: 'Porterhouse', status: 'Sent back: undercooked' },
  { id: 6, item: 'Tomahawk', status: 'Ready' },
];

const statusColors: Record<string, string> = {
  'To be prepared': '#ff9800',
  'Ready': '#43a047',
  'Sent back: missing side': '#e53935',
  'Sent back: undercooked': '#e53935',
};

const Orders: React.FC = () => {
  const { user } = useContext(AuthContext);
  // Branch-specific order visibility for chefs
  let lastOrderItems: any[] = [];
  let lastOrderTotal: string | null = null;
  let lastOrderId: string | null = null;
  let lastOrderEmail: string | null = null;

  if (!user || user.role !== 'CHEF') return null;

  if (user.username === 'Pedro@chef.com') {
    lastOrderItems = JSON.parse(localStorage.getItem('lastOrderItems_SteakzDowntown') || '[]');
    lastOrderTotal = localStorage.getItem('lastOrderTotal_SteakzDowntown') || null;
    lastOrderId = localStorage.getItem('lastOrderId_SteakzDowntown') || null;
    lastOrderEmail = localStorage.getItem('lastOrderEmail_SteakzDowntown') || null;
  } else if (user.username === 'Thiago@chef.com') {
    lastOrderItems = JSON.parse(localStorage.getItem('lastOrderItems_SteakzRiverside') || '[]');
    lastOrderTotal = localStorage.getItem('lastOrderTotal_SteakzRiverside') || null;
    lastOrderId = localStorage.getItem('lastOrderId_SteakzRiverside') || null;
    lastOrderEmail = localStorage.getItem('lastOrderEmail_SteakzRiverside') || null;
  } else if (user.username === 'Yamale@chef.com') {
    lastOrderItems = JSON.parse(localStorage.getItem('lastOrderItems_SteakzUptown') || '[]');
    lastOrderTotal = localStorage.getItem('lastOrderTotal_SteakzUptown') || null;
    lastOrderId = localStorage.getItem('lastOrderId_SteakzUptown') || null;
    lastOrderEmail = localStorage.getItem('lastOrderEmail_SteakzUptown') || null;
  }

  return (
    <div className="menu-page" style={{maxWidth:'700px',margin:'40px auto',background:'#fff',borderRadius:12,boxShadow:'0 2px 16px #0001',padding:'2rem'}}>
      <h2 style={{textAlign:'center',marginBottom:'2rem',fontWeight:700,letterSpacing:1}}>Chef Orders</h2>
      {lastOrderItems.length > 0 && lastOrderId && (
        <div className="premium-bg" style={{marginBottom:32,padding:'1.5rem',borderRadius:16,boxShadow:'0 2px 12px #7b3f0022',border:'1.5px solid #e0e0e0'}}>
          <h3 style={{color:'#7b3f00',fontWeight:800,marginBottom:10}}>New Order</h3>
          <div style={{fontWeight:600}}>Order ID: <span style={{color:'#3949ab'}}>{lastOrderId}</span></div>
          <div style={{marginTop:8,fontWeight:600}}>Status: <span style={{color:'#ff9800'}}>To be prepared</span></div>
          <div style={{marginTop:16}}>
            <div style={{fontWeight:600, marginBottom:6}}>Order Details:</div>
            <ul style={{listStyle:'none',padding:0,margin:0}}>
              {lastOrderEmail && (
                <li style={{color:'#888',fontSize:'0.98rem',marginBottom:4}}><b>Email:</b> {lastOrderEmail}</li>
              )}
              {lastOrderItems.map((item: any, idx: number) => (
                <li key={idx} style={{marginBottom:4}}>
                  <span style={{fontWeight:500}}>{item.name}</span> x{item.quantity} <span style={{color:'#1976d2'}}>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
              <li style={{marginTop:8,fontWeight:600}}>Total: <span style={{color:'#1976d2'}}>${lastOrderTotal || '0.00'}</span></li>
            </ul>
          </div>
        </div>
      )}
      <table className="menu-table" style={{width:'100%',borderCollapse:'collapse',background:'#fafafa'}}>
        <thead>
          <tr style={{background:'#f5f5f5'}}>
            <th style={{padding:'12px 8px',fontWeight:600}}>Order #</th>
            <th style={{padding:'12px 8px',fontWeight:600}}>Item</th>
            <th style={{padding:'12px 8px',fontWeight:600}}>Status</th>
          </tr>
        </thead>
        <tbody>
          {chefOrders.map(order => (
            <tr key={order.id} style={{borderBottom:'1px solid #eee'}}>
              <td style={{padding:'10px 8px',textAlign:'center',fontWeight:500}}>{order.id}</td>
              <td style={{padding:'10px 8px',fontWeight:500}}>{order.item}</td>
              <td style={{padding:'10px 8px'}}>
                <span style={{
                  display:'inline-block',
                  padding:'6px 14px',
                  borderRadius:20,
                  background: statusColors[order.status] || '#bdbdbd',
                  color:'#fff',
                  fontWeight:600,
                  fontSize:'0.98rem',
                  letterSpacing:0.5
                }}>{order.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{marginTop:'2.5rem',textAlign:'center',color:'#888',fontSize:'1.1rem'}}>
        <span role="img" aria-label="chef" style={{fontSize:'2rem'}}>👨‍🍳</span>
        <div style={{marginTop:'0.5rem'}}>Stay sharp, Chef! Orders update in real time.</div>
      </div>
    </div>
  );
};

export default Orders;
