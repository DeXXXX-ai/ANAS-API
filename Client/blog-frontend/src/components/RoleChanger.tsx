import React, { useState } from 'react';
import { changeUserRole } from '../services/api';
import { User } from '../types';

interface RoleChangerProps {
  user: User;
  onRoleChanged: (role: string) => void;
  currentUserId: number;
}

const roleOptions = [
  { value: 'ADMIN', label: 'Admin' },
  { value: 'MANAGER', label: 'Manager' },
  { value: 'CHEF', label: 'Chef' },
  { value: 'ADVERTISING_MANAGER', label: 'Advertising Manager' },
  { value: 'WRITER', label: 'Normal User' },
];

const RoleChanger: React.FC<RoleChangerProps> = ({ user, onRoleChanged, currentUserId }) => {
  const [selectedRole, setSelectedRole] = useState(user.role);
  const [loading, setLoading] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newRole = e.target.value;
    setSelectedRole(newRole);
    setLoading(true);
    // Show 'Changing...' in the select while waiting for API
    try {
      await changeUserRole(user.id, newRole); // Use the correct user id for the API call
      onRoleChanged(newRole);
    } catch (err: any) {
      // Do nothing, just stop loading
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minWidth: 120 }}>
      <select value={selectedRole} onChange={handleChange} disabled={loading || (user.role === 'ADMIN' && user.id === currentUserId)}>
        {roleOptions.map(opt => (
          <option key={opt.value} value={opt.value}>{
            loading && selectedRole === opt.value ? 'Changing...' : opt.label
          }</option>
        ))}
      </select>
      {loading && <span style={{ marginLeft: 8 }}>...</span>}
      {/* No error message shown */}
    </div>
  );
};

export default RoleChanger;
