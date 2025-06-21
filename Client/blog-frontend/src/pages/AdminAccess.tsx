import React, { useContext, useEffect, useState } from 'react';
import '../pages/styles/Menu.css';
import { getAllUsers } from '../services/api';
import { User } from '../types';
import RoleChanger from '../components/RoleChanger';
import { AuthContext } from '../context/AuthContext';

const roleColors: Record<string, string> = {
  'ADMIN': 'admin-role',
  'MANAGER': 'manager-role',
  'CHEF': 'chef-role',
  'ADVERTISING_MANAGER': 'advertising-role',
  'WRITER': 'user-role',
};

const AdminAccess: React.FC = () => {
  const { user: currentUser } = useContext(AuthContext);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAllUsers(1, 100)
      .then((res) => {
        setUsers(res.users);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load users.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1>Admin Access</h1>
      <p>View all registered profiles in the system. (Passwords are hidden for security.)</p>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div style={{color:'#b71c1c'}}>{error}</div>
      ) : users.length === 0 ? (
        <div>No users found.</div>
      ) : (
        <div style={{overflowX:'auto'}}>
          <table className="manager-table admin-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Role</th>
                <th>Created At</th>
                <th>Updated At</th>
                <th>Change Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, idx) => (
                <tr key={u.id || idx}>
                  <td>{u.username}</td>
                  <td>
                    <span className={`role-badge ${roleColors[u.role] || ''}`}>
                      {u.role === 'ADMIN' ? 'Admin' : u.role === 'MANAGER' ? 'Manager' : u.role === 'CHEF' ? 'Chef' : u.role === 'ADVERTISING_MANAGER' ? 'Advertising Manager' : 'Normal User'}
                    </span>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleString()}</td>
                  <td>{new Date(u.updatedAt).toLocaleString()}</td>
                  <td>
                    <RoleChanger user={u} onRoleChanged={role => {
                      setUsers(users => users.map(user => user.id === u.id ? { ...user, role } : user));
                    }} currentUserId={currentUser?.id || 0} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminAccess;
