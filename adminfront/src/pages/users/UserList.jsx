import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiEdit, FiTrash2, FiKey, FiEye, FiUserCheck, FiUserPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { setUsers, deleteUser, updateStatus, resetPassword } from '../../store/slices/userSlice';
import userService from '../../services/user.service';
import DataTable from '../../components/tables/DataTable';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Drawer from '../../components/ui/Drawer';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Dropdown from '../../components/ui/Dropdown';
import { FiMoreVertical } from 'react-icons/fi';
import CreateUser from './CreateUser';
import EditUser from './EditUser';
import { selectHasPermission } from '../../store/slices/permissionSlice';
import { PERMISSIONS } from '../../constants/permissions';

export const UserList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const storeState = useSelector((state) => state);
  const users = storeState.users.list;

  const canCreate = selectHasPermission(storeState, PERMISSIONS.USER_CREATE);
  const canUpdate = selectHasPermission(storeState, PERMISSIONS.USER_UPDATE);
  const canDelete = selectHasPermission(storeState, PERMISSIONS.USER_DELETE);

  // Modal / Drawer states
  const [selectedUser, setSelectedUser] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  const [resetPassUser, setResetPassUser] = useState(null);
  const [newPassword, setNewPassword] = useState('');

  const [deleteId, setDeleteId] = useState(null);
  const [statusUser, setStatusUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch users from database on mount
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await userService.getAllUsers();
        if (response.data && response.data.success) {
          const backendUsers = response.data.data.map(u => ({
            id: u.id,
            name: `${u.firstName || ''} ${u.lastName || ''}`.trim() || 'User',
            email: u.email,
            phone: u.phoneNo,
            role: u.roleName || 'Admin',
            status: 'Active',
            address: u.address || '',
            stateId: u.stateId,
            stateName: u.stateName,
            cityId: u.cityId,
            cityName: u.cityName,
            pincodeId: u.pincodeId,
            pincodeNumber: u.pincodeNumber,
            gender: u.gender,
            dob: u.dob ? u.dob.split('T')[0] : '',
            profilePicture: u.profilePicture
          }));
          dispatch(setUsers(backendUsers));
        }
      } catch (err) {
        console.error('Failed to load users from database', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [dispatch]);

  const handleOpenDrawer = (usr) => {
    setSelectedUser(usr);
    setIsDrawerOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      const response = await userService.deleteUser(deleteId);
      if (response.data && response.data.success) {
        dispatch(deleteUser(deleteId));
        toast.success('User record deleted from database successfully!');
      } else {
        toast.error(response.data?.message || 'Failed to delete user.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete user.');
    }
    setDeleteId(null);
  };

  const handleStatusChange = async (usr, newStatus) => {
    try {
      const response = await userService.updateUser(usr.id, {
        name: usr.name,
        username: usr.username || usr.email,
        email: usr.email,
        phone: usr.phone,
        department: usr.department || 'Admin',
        role: usr.role,
        status: newStatus,
        address: usr.address || '',
        stateId: usr.stateId,
        cityId: usr.cityId,
        pincodeId: usr.pincodeId,
        gender: usr.gender,
        dob: usr.dob,
        profilePicture: usr.profilePicture
      });
      if (response.data && response.data.success) {
        dispatch(updateStatus({ id: usr.id, status: newStatus }));
        toast.success(`${usr.name}'s status changed to ${newStatus}!`);
      } else {
        toast.error('Failed to update status.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to update status.');
    }
    setStatusUser(null);
  };

  const handleResetPassword = () => {
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters!');
      return;
    }
    dispatch(resetPassword({ id: resetPassUser.id, password: newPassword }));
    toast.success(`Password reset successfully for ${resetPassUser.name}!`);
    setResetPassUser(null);
    setNewPassword('');
  };

  const columns = [
    { header: 'Name', accessorKey: 'name' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Mobile', accessorKey: 'phone' },
    { header: 'Role', accessorKey: 'role' },
    { header: 'Department', accessorKey: 'department' },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (info) => {
        const val = info.getValue();
        const variant = val === 'Active' ? 'success' : val === 'Inactive' ? 'warning' : 'danger';
        return <Badge variant={variant}>{val}</Badge>;
      }
    },
    {
      header: 'Actions',
      id: 'actions',
      cell: (info) => {
        const row = info.row.original;
        const isSuperAdmin = row.role === 'Super Admin';

        const actionItems = [];
        
        actionItems.push({ label: 'View Details', icon: FiEye, onClick: () => handleOpenDrawer(row) });
        
        if (!isSuperAdmin) {
          if (canUpdate) {
            actionItems.push({ label: 'Edit', icon: FiEdit, onClick: () => setEditingUser(row) });
            actionItems.push({ label: 'Reset Password', icon: FiKey, onClick: () => setResetPassUser(row) });
            actionItems.push({ label: 'Change Status', icon: FiUserCheck, onClick: () => setStatusUser(row) });
          }
          if (canDelete) {
            actionItems.push({ divider: true });
            actionItems.push({ label: 'Delete', icon: FiTrash2, onClick: () => setDeleteId(row.id), danger: true });
          }
        }

        return (
          <Dropdown
            trigger={
              <button className="p-1.5 hover:bg-bg-accent rounded-lg transition-colors flex items-center justify-center cursor-pointer">
                <FiMoreVertical className="h-5 w-5 text-muted-main" />
              </button>
            }
            items={actionItems}
            align="right"
            usePortal={true}
          />
        );
      }
    }
  ];

  const headerActionButton = canCreate ? (
    <Button variant="primary" size="sm" onClick={() => setIsCreateModalOpen(true)} className="cursor-pointer">
      <FiUserPlus className="mr-1.5 h-4 w-4" /> Add User
    </Button>
  ) : null;

  return (
    <div className="flex flex-col gap-6 text-left">
      <DataTable
        title="User Management"
        description="Configure administrative access logs, roles, and profiles."
        actions={headerActionButton}
        columns={columns}
        data={users}
        loading={loading}
        searchPlaceholder="Search users by name, role or department..."
      />

      {/* Profile Detail Drawer */}
      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="User Profile Details">
        {selectedUser && (
          <div className="flex flex-col gap-6 select-none">
            <div className="flex flex-col items-center gap-2 border-b border-border-main pb-5 text-center">
              <div className="h-20 w-20 rounded-full bg-primary-main/10 flex items-center justify-center font-display font-bold text-2xl text-primary-main">
                {selectedUser.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="font-display font-semibold text-lg text-text-main">{selectedUser.name}</h3>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold">{selectedUser.designation}</p>
              <Badge variant={selectedUser.status === 'Active' ? 'success' : selectedUser.status === 'Inactive' ? 'warning' : 'danger'}>
                {selectedUser.status}
              </Badge>
            </div>
            
            <div className="flex flex-col gap-4 text-xs">
              <div>
                <span className="text-muted-main block font-semibold">Username</span>
                <span className="text-text-main text-sm font-bold">{selectedUser.username}</span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold">Email Address</span>
                <span className="text-text-main text-sm font-bold">{selectedUser.email}</span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold">Mobile Number</span>
                <span className="text-text-main text-sm font-bold">{selectedUser.phone}</span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold">Role & Access Group</span>
                <span className="text-text-main text-sm font-bold">{selectedUser.role}</span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold">Department</span>
                <span className="text-text-main text-sm font-bold">{selectedUser.department}</span>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
        title="Remove User"
        message="Are you sure you want to permanently delete this user? They will lose access to the Verdan Panel."
      />

      {/* Status Adjust Modal */}
      <Modal isOpen={statusUser !== null} onClose={() => setStatusUser(null)} title="Change Account Status" size="sm">
        {statusUser && (
          <div className="flex flex-col gap-4 text-left">
            <p className="text-sm text-text-main/80">Configure active account status for <strong>{statusUser.name}</strong>:</p>
            <div className="flex flex-col gap-2">
              {['Active', 'Inactive', 'Blocked'].map((st) => (
                <button
                  key={st}
                  onClick={() => handleStatusChange(statusUser, st)}
                  className={`w-full py-2.5 px-4 text-left text-sm rounded-lg border transition-all cursor-pointer font-semibold
                    ${statusUser.status === st 
                      ? 'border-primary-main bg-primary-main/10 text-primary-main' 
                      : 'border-border-main hover:bg-bg-accent/40 text-text-main'}`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Reset Password Modal */}
      <Modal isOpen={resetPassUser !== null} onClose={() => setResetPassUser(null)} title="Reset Credentials Password" size="sm">
        {resetPassUser && (
          <div className="flex flex-col gap-4 text-left">
            <p className="text-sm text-text-main/80">Set a new dashboard password for <strong>{resetPassUser.name}</strong>:</p>
            <Input
              label="New Password"
              type="password"
              placeholder="Min 6 characters..."
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <div className="flex justify-end gap-3 mt-2">
              <Button variant="outline" size="sm" onClick={() => setResetPassUser(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleResetPassword}>
                Save Password
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create User Modal */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Add User" size="lg">
        <CreateUser isModal={true} onClose={() => setIsCreateModalOpen(false)} />
      </Modal>

      {/* Edit User Modal */}
      <Modal isOpen={editingUser !== null} onClose={() => setEditingUser(null)} title="Edit User Profile" size="lg">
        {editingUser && (
          <EditUser 
            isModal={true} 
            userId={editingUser.id} 
            onClose={() => setEditingUser(null)} 
          />
        )}
      </Modal>
    </div>
  );
};

export default UserList;
