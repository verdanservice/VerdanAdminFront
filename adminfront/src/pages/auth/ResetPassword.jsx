import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { FiLock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { RESET_PASSWORD_SCHEMA } from '../../validations/schemas';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export const ResetPassword = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(RESET_PASSWORD_SCHEMA),
  });

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.success('Password updated successfully!');
    navigate('/login');
  };

  return (
    <div className="flex flex-col gap-4 text-left">
      <div className="text-center">
        <h3 className="font-display font-bold text-lg text-text-main">Reset Password</h3>
        <p className="text-xs text-muted-main mt-1">Configure your new security credentials.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="New Password"
          type="password"
          icon={FiLock}
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />

        <Input
          label="Confirm New Password"
          type="password"
          icon={FiLock}
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <Button variant="primary" type="submit" loading={isSubmitting} className="w-full mt-2 cursor-pointer">
          Save New Password
        </Button>
      </form>
    </div>
  );
};

export default ResetPassword;
