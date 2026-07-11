import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link } from 'react-router-dom';
import { FiMail } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { FORGOT_PASSWORD_SCHEMA } from '../../validations/schemas';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(FORGOT_PASSWORD_SCHEMA),
  });

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.success('Password reset link sent to ' + data.email);
  };

  return (
    <div className="flex flex-col gap-4 text-left">
      <div className="text-center">
        <h3 className="font-display font-bold text-lg text-text-main">Forgot Password</h3>
        <p className="text-xs text-muted-main mt-1">Enter your registered email to recover access.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Email Address"
          type="email"
          icon={FiMail}
          placeholder="verdan@admin.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <Button variant="primary" type="submit" loading={isSubmitting} className="w-full mt-2 cursor-pointer">
          Send Recovery Link
        </Button>

        <div className="text-center text-xs mt-2">
          <Link to="/login" className="text-primary-main hover:underline font-semibold">
            Back to Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
