import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { ROLES } from '../../constants/roles';
import authService from '../../services/auth.service';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

const REGISTER_USER_SCHEMA = Yup.object().shape({
  name: Yup.string().required('User Name is required'),
  username: Yup.string().required('Username is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  password: Yup.string().min(6, 'Min 6 characters').required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Password confirmation required'),
  role: Yup.string().required('Role is required'),
  department: Yup.string().required('Department is required'),
  designation: Yup.string().required('Designation is required'),
});

export const RegisterUser = () => {
  const navigate = useNavigate();
  const roles = useSelector((state) => state.roles.rolesList);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(REGISTER_USER_SCHEMA),
  });

  const onSubmit = async (data) => {
    try {
      await authService.registerUser({
        ...data,
        status: 'Inactive', // Defaults to Inactive until Super Admin approves
      });
      toast.success('Registration request submitted! Awaiting administrator approval.');
      navigate('/login');
    } catch (err) {
      toast.error('Failed to submit registration. Try again.');
    }
  };

  return (
    <div className="flex flex-col gap-4 text-left">
      <div className="text-center">
        <h3 className="font-display font-bold text-lg text-text-main">User Registration</h3>
        <p className="text-xs text-muted-main mt-1">Submit onboarding details to request credentials.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Full Name" error={errors.name?.message} {...register('name')} />
        <Input label="Username" error={errors.username?.message} {...register('username')} />
        <Input label="Email Address" type="email" error={errors.email?.message} {...register('email')} />
        <Input label="Mobile Number" error={errors.phone?.message} {...register('phone')} />
        
        <Input label="Password" type="password" error={errors.password?.message} {...register('password')} />
        <Input label="Confirm Password" type="password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
        
        <Select
          label="Role Type"
          error={errors.role?.message}
          options={roles.map(r => ({ value: r.name, label: r.name }))}
          placeholder="Select Role"
          {...register('role')}
        />
        
        <Input label="Department" error={errors.department?.message} {...register('department')} />
        <div className="sm:col-span-2">
          <Input label="Designation" error={errors.designation?.message} {...register('designation')} />
        </div>

        <div className="sm:col-span-2 flex flex-col gap-3 mt-2">
          <Button variant="primary" type="submit" loading={isSubmitting} className="w-full cursor-pointer">
            Register User
          </Button>
          <div className="text-center text-xs">
            <Link to="/login" className="text-primary-main hover:underline font-semibold">
              Already registered? Back to Login
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default RegisterUser;
