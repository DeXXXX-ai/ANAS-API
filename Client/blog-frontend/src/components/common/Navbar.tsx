import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import '../../components/common/STYLES/Navbar.css';
import '../../index.css';

const Navbar: React.FC = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="premium-navbar" style={{
      background: 'linear-gradient(90deg,#7b3f00 0%,#f5f7fa 100%)', // Warm brown to cream for restaurant feel
      color: '#fff',
      boxShadow: '0 2px 16px #7b3f0022',
      borderBottom: '2px solid #e0e0e0',
      padding: '0.7rem 0',
      fontFamily: 'Inter, Segoe UI, Arial, sans-serif',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 2vw'}}>
        <Link to="/" className="logo" style={{
          fontSize:'2.3rem',
          fontWeight:900,
          color:'#7b3f00',
          letterSpacing:2,
          textShadow:'0 2px 8px #f5f7fa',
          fontFamily:'Georgia, serif',
          display:'flex',
          alignItems:'center',
          gap: '0.5rem'
        }}>
          <span role="img" aria-label="steak" style={{fontSize:'2.1rem',verticalAlign:'middle'}}>🥩</span> Steakz
        </Link>
        <div className="nav-links" style={{display:'flex',alignItems:'center',gap:'1.3rem'}}>
          {/* Hide Menu and Reservation for ADVERTISING_MANAGER */}
          {(!user || user.role !== 'ADMIN') && user && user.role !== 'CHEF' && user.role !== 'ADVERTISING_MANAGER' && <Link to="/menu">Menu</Link>}
          {user && user.role !== 'MANAGER' && user.role !== 'ADMIN' && user.role !== 'CHEF' && user.role !== 'ADVERTISING_MANAGER' && (
            <Link to="/reservation">Order/Reserve</Link>
          )}
          {/* Show Menu and Reservation if no user is signed in */}
          {!user && (
            <>
              <Link to="/menu">Menu</Link>
              <Link to="/reservation">Order/Reserve</Link>
            </>
          )}
          <Link to="/insights">Insights</Link>
          {user && (user.username === 'anaslouhichi@admin.gov' || user.role === 'ADMIN') && (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/branches">Branches</Link>
              <Link to="/admin-reservations">Reservations</Link>
            </>
          )}
          {user && user.role === 'MANAGER' && (
            <div className="manager-dropdown" style={{position:'relative'}}>
              <button style={{
                background:'none',
                border:'none',
                color:'#7b3f00',
                fontWeight:700,
                fontSize:'1.08rem',
                cursor:'pointer',
                padding:'6px 12px',
                borderRadius:'6px',
                display:'flex',
                alignItems:'center',
                gap:'0.5rem',
                transition:'background 0.2s',
                minWidth:120
              }}
                onClick={e => {
                  const menu = document.getElementById('manager-menu');
                  if (menu) menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
                }}
                onBlur={e => {
                  setTimeout(() => {
                    const menu = document.getElementById('manager-menu');
                    if (menu) menu.style.display = 'none';
                  }, 150);
                }}
              >
                Manager Menu <span style={{fontSize:'1.1em'}}>▼</span>
              </button>
              <div id="manager-menu" style={{
                display:'none',
                position:'absolute',
                top:'110%',
                left:0,
                background:'#fff',
                boxShadow:'0 2px 12px #7b3f0022',
                borderRadius:10,
                minWidth:200,
                zIndex:1000,
                padding:'8px 0',
                border:'1.5px solid #e0e0e0',
                fontWeight:600
              }}>
                <Link to="/inventory-management" style={{display:'block',padding:'8px 18px',color:'#7b3f00',textDecoration:'none'}}>Inventory</Link>
                <Link to="/employee-scheduling" style={{display:'block',padding:'8px 18px',color:'#7b3f00',textDecoration:'none'}}>Scheduling</Link>
                <Link to="/order-reports" style={{display:'block',padding:'8px 18px',color:'#7b3f00',textDecoration:'none'}}>Reports</Link>
                <Link to="/supplier-contacts" style={{display:'block',padding:'8px 18px',color:'#7b3f00',textDecoration:'none'}}>Suppliers</Link>
                <Link to="/menu-management" style={{display:'block',padding:'8px 18px',color:'#7b3f00',textDecoration:'none'}}>Menu Mgmt</Link>
                <Link to="/branches-manager" style={{display:'block',padding:'8px 18px',color:'#7b3f00',textDecoration:'none'}}>Branches</Link>
                <Link to="/employees-comments" style={{display:'block',padding:'8px 18px',color:'#7b3f00',textDecoration:'none'}}>Employees Comments</Link>
                <Link to="/candidates-applications" style={{display:'block',padding:'8px 18px',color:'#7b3f00',textDecoration:'none'}}>Candidates Applications</Link>
                <Link to="/calendar" style={{display:'block',padding:'8px 18px',color:'#7b3f00',textDecoration:'none'}}>Calendar</Link>
              </div>
            </div>
          )}
          {user && (user.role === 'CHEF' || user.username === 'Pedro@chef.com' || user.username === 'Thiago@chef.com' || user.username === 'Yamale@chef.com') && (
            <>
              <Link to="/orders">Orders</Link>
              <Link to="/schedule">Schedule</Link>
              <Link to="/chef-post">Post to Manager</Link>
            </>
          )}
          {user && (user.username === 'anaslouhichi@admin.gov' || user.role === 'ADMIN') && (
            <Link to="/admin-access">Admin Access</Link>
          )}
          {user && user.role === 'ADVERTISING_MANAGER' && (
            <Link to="/advertisement-plans">Advertisement Plans</Link>
          )}
          <Link to="/about-system">About</Link>
          {(!user || user.role === 'WRITER') && (
            <Link to="/branches">Branches</Link>
          )}
          {!user ? (
            <>
              <Link to="/login" className="premium-btn" style={{padding:'7px 22px',fontSize:'1rem',marginLeft:8,background:'linear-gradient(90deg,#7b3f00 60%,#f5f7fa 100%)',color:'#fff',fontWeight:700}}>Sign In</Link>
              <Link to="/signup" className="premium-btn" style={{padding:'7px 22px',fontSize:'1rem',marginLeft:4,background:'linear-gradient(90deg,#ffd600 60%,#fffde7 100%)',color:'#7b3f00',fontWeight:800}}>Sign Up</Link>
            </>
          ) : (
            <button className="premium-btn" style={{padding:'7px 22px',fontSize:'1rem',marginLeft:8,background:'linear-gradient(90deg,#7b3f00 60%,#f5f7fa 100%)',color:'#fff',fontWeight:700}} onClick={handleLogout}>Log Out</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

// TODO: Students - Enhance the Navbar with the following:
// 1. Add responsive design (e.g., hamburger menu for mobile)
// 2. Add styling for active links using react-router-dom's NavLink
// 3. Add accessibility attributes (e.g., aria-labels)

