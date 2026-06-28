import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { addUser } from '../../store/slices/userSlice';
import { ROLES } from '../../constants/roles';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

const CREATE_USER_SCHEMA = Yup.object().shape({
  name: Yup.string().required('User Name is required'),
  username: Yup.string().required('Username is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  password: Yup.string().min(6, 'Min 6 characters').required('Password is required'),
  role: Yup.string().required('Role is required'),
  department: Yup.string().required('Department is required'),
  status: Yup.string().required('Status is required'),
});

export const CreateUser = ({ onClose, isModal = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(CREATE_USER_SCHEMA),
    defaultValues: {
      status: 'Active'
    }
  });

  const onSubmit = async (data) => {
    // Artificial delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    dispatch(addUser(data));
    toast.success('User created successfully!');
    if (isModal && onClose) {
      onClose();
    } else {
      navigate('/users/list');
    }
  };

  const formContent = (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Input label="Full Name" error={errors.name?.message} {...register('name')} />
      <Input label="Username" error={errors.username?.message} {...register('username')} />
      <Input label="Email Address" type="email" error={errors.email?.message} {...register('email')} />
      <Input label="Mobile Number" error={errors.phone?.message} {...register('phone')} />
      
      <Input label="Password" type="password" error={errors.password?.message} {...register('password')} />
      <Input label="Department" error={errors.department?.message} {...register('department')} />

      <Select
        label="Role"
        error={errors.role?.message}
        options={Object.values(ROLES).map(r => ({ value: r, label: r }))}
        placeholder="Select Role"
        {...register('role')}
      />
      <Select
        label="Initial Status"
        error={errors.status?.message}
        options={[
          { value: 'Active', label: 'Active' },
          { value: 'Inactive', label: 'Inactive' },
          { value: 'Blocked', label: 'Blocked' },
        ]}
        {...register('status')}
      />

      <div className="sm:col-span-2 flex justify-end gap-3 mt-4 border-t border-border-main pt-4">
        <Button variant="outline" type="button" onClick={isModal ? onClose : () => navigate('/users/list')}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" loading={isSubmitting} className="cursor-pointer">
          Create User
        </Button>
      </div>
    </form>
  );

  if (isModal) {
    return formContent;
  }

  return (
    <div className="max-w-xl p-6 border border-border-main rounded-xl bg-bg-card shadow-premium text-left flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-bold font-display text-text-main">Create User</h2>
        <p className="text-xs text-muted-main">Register new administrative user with dynamic RBAC controls.</p>
      </div>
      {formContent}
    </div>
  );
};

export default CreateUser;
