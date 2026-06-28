import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { updateUser } from '../../store/slices/userSlice';
import { ROLES } from '../../constants/roles';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

const EDIT_USER_SCHEMA = Yup.object().shape({
  name: Yup.string().required('User Name is required'),
  username: Yup.string().required('Username is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  role: Yup.string().required('Role is required'),
  department: Yup.string().required('Department is required'),
  designation: Yup.string().required('Designation is required'),
  status: Yup.string().required('Status is required'),
});

export const EditUser = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const user = useSelector((state) => 
    state.users.list.find(u => u.id === Number(id))
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(EDIT_USER_SCHEMA),
  });

  useEffect(() => {
    if (user) {
      setValue('name', user.name);
      setValue('username', user.username);
      setValue('email', user.email);
      setValue('phone', user.phone);
      setValue('role', user.role);
      setValue('department', user.department);
      setValue('designation', user.designation);
      setValue('status', user.status);
    } else {
      toast.error('User not found!');
      navigate('/users/list');
    }
  }, [user, setValue, navigate]);

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    dispatch(updateUser({ id, data }));
    toast.success('User updated successfully!');
    navigate('/users/list');
  };

  return (
    <div className="max-w-xl p-6 border border-border-main rounded-xl bg-bg-card shadow-premium text-left flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-bold font-display text-text-main">Edit User Profile</h2>
        <p className="text-xs text-muted-main">Update profile settings and role access configurations.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Full Name" error={errors.name?.message} {...register('name')} />
        <Input label="Username" error={errors.username?.message} {...register('username')} />
        <Input label="Email Address" type="email" error={errors.email?.message} {...register('email')} />
        <Input label="Mobile Number" error={errors.phone?.message} {...register('phone')} />
        
        <Select
          label="Role"
          error={errors.role?.message}
          options={Object.values(ROLES).map(r => ({ value: r, label: r }))}
          placeholder="Select Role"
          {...register('role')}
        />
        <Select
          label="Status"
          error={errors.status?.message}
          options={[
            { value: 'Active', label: 'Active' },
            { value: 'Inactive', label: 'Inactive' },
            { value: 'Blocked', label: 'Blocked' },
          ]}
          {...register('status')}
        />
        
        <Input label="Department" error={errors.department?.message} {...register('department')} />
        <Input label="Designation" error={errors.designation?.message} {...register('designation')} />

        <div className="sm:col-span-2 flex justify-end gap-3 mt-4 border-t border-border-main pt-4">
          <Button variant="outline" type="button" onClick={() => navigate('/users/list')}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={isSubmitting} className="cursor-pointer">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditUser;
