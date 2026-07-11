import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiEdit, FiTrash2, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { setRoles, addRole, deleteRole, updateRole } from '../../store/slices/roleSlice';
import roleService from '../../services/role.service';
import DataTable from '../../components/tables/DataTable';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Badge from '../../components/ui/Badge';

export const RoleList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const roles = useSelector((state) => state.roles.rolesList);
  
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [originalName, setOriginalName] = useState('');
  
  const [roleName, setRoleName] = useState('');
  const [roleDesc, setRoleDesc] = useState('');
  const [deleteName, setDeleteName] = useState(null);

  // Load roles from database on mount
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await roleService.getRoles();
        if (response.data && response.data.success) {
          const backendRoles = response.data.data
            .map(r => ({
              id: r.id,
              name: r.roleName,
              description: r.description || '',
              status: 'Active'
            }));
          dispatch(setRoles(backendRoles));
        }
      } catch (err) {
        console.error('Failed to fetch roles from database', err);
      }
    };
    fetchRoles();
  }, [dispatch]);

  const handleOpenAdd = () => {
    setIsEditing(false);
    setRoleName('');
    setRoleDesc('');
    setIsOpen(true);
  };

  const handleOpenEdit = (role) => {
    setIsEditing(true);
    setOriginalName(role.name);
    setRoleName(role.name);
    setRoleDesc(role.description);
    setIsOpen(true);
  };

  const handleSave = async () => {
    if (!roleName) {
      toast.error('Role name is required!');
      return;
    }
    const normalizedInput = roleName.toLowerCase().replace(/\s+/g, '');
    if (normalizedInput === 'superadmin') {
      toast.error('Cannot create or edit a role with the name Super Admin!');
      return;
    }
    if (isEditing) {
      if (roleName.toLowerCase() !== originalName.toLowerCase()) {
        if (roles.find(r => r.name.toLowerCase() === roleName.toLowerCase())) {
          toast.error('Role already exists!');
          return;
        }
      }
      const roleObj = roles.find(r => r.name === originalName);
      if (roleObj && roleObj.id) {
        try {
          const response = await roleService.updateRole(roleObj.id, { name: roleName, description: roleDesc });
          if (response.data && response.data.success) {
            dispatch(updateRole({ originalName, name: roleName, description: roleDesc }));
            toast.success('Role details updated in database!');
          } else {
            toast.error(response.data?.message || 'Failed to update role.');
          }
        } catch (err) {
          console.error(err);
          const msg = err.message === 'Network Error' ? 'Network Error: Please make sure your backend C# server is running on port 5137!' : 'Failed to update role.';
          toast.error(msg);
        }
      } else {
        dispatch(updateRole({ originalName, name: roleName, description: roleDesc }));
        toast.success('Role description saved!');
      }
    } else {
      if (roles.find(r => r.name.toLowerCase() === roleName.toLowerCase())) {
        toast.error('Role already exists!');
        return;
      }
      try {
        const response = await roleService.createRole({ name: roleName, description: roleDesc });
        if (response.data && response.data.success) {
          const newRoleId = response.data.data;
          dispatch(addRole({ id: newRoleId, name: roleName, description: roleDesc }));
          toast.success('New role registered in database!');
        } else {
          toast.error(response.data?.message || 'Failed to register role.');
        }
      } catch (err) {
        console.error(err);
        const msg = err.message === 'Network Error' ? 'Network Error: Please make sure your backend C# server is running on port 5137!' : 'Failed to register role.';
        toast.error(msg);
      }
    }
    setIsOpen(false);
  };

  const handleDelete = async () => {
    if (deleteName === 'Super Admin') {
      toast.error('Cannot remove Super Admin role!');
      setDeleteName(null);
      return;
    }
    const roleObj = roles.find(r => r.name === deleteName);
    if (roleObj && roleObj.id) {
      try {
        const response = await roleService.deleteRole(roleObj.id);
        if (response.data && response.data.success) {
          dispatch(deleteRole(deleteName));
          toast.success('Role deleted from database successfully!');
        } else {
          toast.error(response.data?.message || 'Failed to delete role.');
        }
      } catch (err) {
        console.error(err);
        const msg = err.message === 'Network Error' ? 'Network Error: Please make sure your backend C# server is running on port 5137!' : 'Failed to delete role.';
        toast.error(msg);
      }
    } else {
      dispatch(deleteRole(deleteName));
      toast.success('Role deleted successfully!');
    }
    setDeleteName(null);
  };

  const columns = [
    { header: 'Role Group Name', accessorKey: 'name' },
    { header: 'Description', accessorKey: 'description' },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (info) => <Badge variant={info.getValue() === 'Active' ? 'success' : 'danger'}>{info.getValue()}</Badge>
    },
    {
      header: 'Actions',
      id: 'actions',
      cell: (info) => {
        const row = info.row.original;
        const isSuperAdmin = row.name.toLowerCase().replace(/\s+/g, '') === 'superadmin';
        if (isSuperAdmin) {
          return <Badge variant="success">System Protected</Badge>;
        }
        return (
          <div className="flex gap-1.5">
            <button
              onClick={() => navigate(`/roles/matrix?role=${row.name}`)}
              className="p-1.5 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 rounded-lg transition-colors cursor-pointer"
              title="Configure Permissions Matrix"
            >
              <FiShield className="h-4 w-4" />
            </button>
            <button
              onClick={() => handleOpenEdit(row)}
              className="p-1.5 text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-950/20 rounded-lg transition-colors cursor-pointer"
              title="Edit Description"
            >
              <FiEdit className="h-4 w-4" />
            </button>
            <button
              onClick={() => setDeleteName(row.name)}
              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors cursor-pointer"
              title="Delete Role"
            >
              <FiTrash2 className="h-4 w-4" />
            </button>
          </div>
        );
      }
    }
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-text-main">Role Management</h2>
          <p className="text-xs text-muted-main">Configure administrative access groupings and roles mapping.</p>
        </div>
        <Button variant="primary" size="sm" onClick={handleOpenAdd} className="cursor-pointer">
          <FiPlus className="mr-1.5 h-4 w-4" /> Create Role
        </Button>
      </div>

      <DataTable columns={columns} data={roles} searchPlaceholder="Search roles..." />

      {/* Save Role Modal */}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={isEditing ? 'Edit Role Details' : 'Create Access Role'}>
        <div className="flex flex-col gap-4 text-left">
          <Input
            label="Role Name"
            placeholder="e.g. Finance Officer"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            disabled={isEditing && roleName === 'Super Admin'}
          />
          <Textarea
            label="Role Description"
            placeholder="Provide summary of authorization limits..."
            value={roleDesc}
            onChange={(e) => setRoleDesc(e.target.value)}
          />
          <div className="flex justify-end gap-3 mt-4 border-t border-border-main pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              {isEditing ? 'Save Changes' : 'Create Role'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete confirm dialog */}
      <ConfirmDialog
        isOpen={deleteName !== null}
        onClose={() => setDeleteName(null)}
        onConfirm={handleDelete}
        title="Remove Role"
        message={`Are you sure you want to delete the "${deleteName}" role? Any employee assigned to this role will lose their access groups.`}
      />
    </div>
  );
};

export default RoleList;
