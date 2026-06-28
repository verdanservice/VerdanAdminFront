import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateRolePermissions } from '../../store/slices/roleSlice';
import PermissionTable from '../../components/tables/PermissionTable';
import Select from '../../components/ui/Select';
import toast from 'react-hot-toast';

export const PermissionMatrix = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedRole = searchParams.get('role') || 'Admin';

  const roles = useSelector((state) => state.roles.rolesList);
  const rolePermissions = useSelector((state) => state.roles.rolePermissions);
  const currentPermissions = rolePermissions[selectedRole] || [];

  const handlePermissionChange = (newPerms) => {
    dispatch(updateRolePermissions({ role: selectedRole, permissions: newPerms }));
    toast.success(`Matrix updated for "${selectedRole}" group!`);
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-text-main">Permission Matrix</h2>
          <p className="text-xs text-muted-main">Configure functional permission limits by active role groupings.</p>
        </div>
        <div className="w-60">
          <Select
            label="Active Role Matrix"
            value={selectedRole}
            onChange={(e) => setSearchParams({ role: e.target.value })}
            options={roles.map(r => ({ value: r.name, label: r.name }))}
          />
        </div>
      </div>

      <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-400 rounded-lg text-xs leading-relaxed max-w-2xl select-none">
        <strong>Developer Guide:</strong> Adjusting checks here instantly configures what links show on the sidebar navigation for that specific role group. Switch the role on the Top Navbar to see modifications.
      </div>

      <PermissionTable
        roleName={selectedRole}
        currentPermissions={currentPermissions}
        onPermissionChange={handlePermissionChange}
      />
    </div>
  );
};

export default PermissionMatrix;
