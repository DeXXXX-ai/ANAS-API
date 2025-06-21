import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

interface ProtectedRouteProps {
  adminOnly?: boolean;
  managerOnly?: boolean;
  chefOnly?: boolean;
  children: React.ReactNode;
}

const ADMIN_EMAIL = 'anaslouhichi@admin.gov';

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ adminOnly = false, managerOnly = false, chefOnly = false, children }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    // Not logged in
    return <Navigate to="/" replace />;
  }

  if (adminOnly && (user.username !== ADMIN_EMAIL && user.role !== 'ADMIN')) {
    // Not admin
    return <div style={{color:'#b71c1c',textAlign:'center',marginTop:'48px',fontWeight:600,fontSize:'1.3rem'}}>Unauthorized: Admins only.</div>;
  }

  if (managerOnly && user.role !== 'MANAGER') {
    // Not manager
    return <div style={{color:'#b71c1c',textAlign:'center',marginTop:'48px',fontWeight:600,fontSize:'1.3rem'}}>Unauthorized: Managers only.</div>;
  }

  if (chefOnly && user.role !== 'CHEF') {
    // Not chef
    return <div style={{color:'#b71c1c',textAlign:'center',marginTop:'48px',fontWeight:600,fontSize:'1.3rem'}}>Unauthorized: Chefs only.</div>;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
