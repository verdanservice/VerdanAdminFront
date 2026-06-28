import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FiLock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import authService from '../../services/auth.service';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const CHANGE_PASSWORD_SCHEMA = Yup.object().shape({
  currentPassword: Yup.string().required('Current Password is required'),
  newPassword: Yup.string().min(6, 'Minimum 6 chars').required('New Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
    .required('Please confirm your new password'),
});

export const ChangePassword = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(CHANGE_PASSWORD_SCHEMA),
  });

  const onSubmit = async (data) => {
    try {
      await authService.changePassword(data);
      toast.success('Password updated successfully!');
      reset();
    } catch (err) {
      toast.error('Failed to change password. Try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 border border-border-main rounded-xl bg-bg-card shadow-premium text-left flex flex-col gap-5">
      <div>
        <h2 className="text-lg font-bold font-display text-text-main">Change Password</h2>
        <p className="text-xs text-muted-main">Update your account credentials settings.</p>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Current Password"
          type="password"
          icon={FiLock}
          error={errors.currentPassword?.message}
          {...register('currentPassword')}
        />
        <Input
          label="New Password"
          type="password"
          icon={FiLock}
          error={errors.newPassword?.message}
          {...register('newPassword')}
        />
        <Input
          label="Confirm New Password"
          type="password"
          icon={FiLock}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        
        <Button variant="primary" type="submit" loading={isSubmitting} className="mt-2 cursor-pointer">
          Change Password
        </Button>
      </form>
    </div>
  );
};

export default ChangePassword;
