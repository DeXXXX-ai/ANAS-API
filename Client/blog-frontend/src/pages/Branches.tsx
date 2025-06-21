import React from 'react';
import '../index.css';

const branches = [
  {
    name: 'Steakz Downtown',
    address: '123 Main St, Downtown City',
    phone: '(555) 123-4567',
    hours: 'Mon-Sun: 11:00 AM - 11:00 PM',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    map: 'https://goo.gl/maps/abc123',
  },
  {
    name: 'Steakz Riverside',
    address: '456 River Rd, Riverside',
    phone: '(555) 987-6543',
    hours: 'Mon-Sun: 12:00 PM - 12:00 AM',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
    map: 'https://goo.gl/maps/def456',
  },
  {
    name: 'Steakz Uptown',
    address: '789 Uptown Ave, Uptown',
    phone: '(555) 246-8101',
    hours: 'Mon-Sat: 10:00 AM - 10:00 PM',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    map: 'https://goo.gl/maps/ghi789',
  },
];

const Branches: React.FC = () => {
  return (
    <div className="premium-bg" style={{maxWidth:'900px',margin:'48px auto',padding:'2.5rem 2rem',borderRadius:24,boxShadow:'0 8px 40px #7b3f0022',border:'2px solid #e0e0e0'}}>
      <h2 className="premium-title" style={{marginBottom:'2.2rem'}}>Our Branches</h2>
      <div style={{display:'flex',flexWrap:'wrap',gap:'2.5rem',justifyContent:'center'}}>
        {branches.map((branch, idx) => (
          <div key={idx} className="premium-card" style={{width:320,minHeight:380,display:'flex',flexDirection:'column',alignItems:'center',background:'#fffbe7'}}>
            <img src={branch.image} alt={branch.name} style={{width:'100%',height:160,objectFit:'cover',borderRadius:14,marginBottom:18,boxShadow:'0 2px 12px #7b3f0022'}} />
            <h3 style={{color:'#7b3f00',fontWeight:800,fontSize:'1.35rem',marginBottom:8,fontFamily:'Georgia,serif'}}>{branch.name}</h3>
            <div style={{color:'#23243a',fontWeight:600,marginBottom:6}}>{branch.address}</div>
            <div style={{color:'#7b3f00',marginBottom:6}}><b>Phone:</b> {branch.phone}</div>
            <div style={{color:'#7b3f00',marginBottom:6}}><b>Hours:</b> {branch.hours}</div>
            <a href={branch.map} target="_blank" rel="noopener noreferrer" className="premium-btn" style={{marginTop:10,padding:'7px 18px',fontSize:'1rem',background:'linear-gradient(90deg,#ffd600 60%,#fffde7 100%)',color:'#7b3f00',fontWeight:800}}>View on Map</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Branches;
