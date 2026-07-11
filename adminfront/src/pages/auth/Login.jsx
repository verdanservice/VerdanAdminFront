import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiLock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { login } from '../../store/slices/authSlice';
import { LOGIN_SCHEMA } from '../../validations/schemas';
import authService from '../../services/auth.service';
import userService from '../../services/user.service';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(LOGIN_SCHEMA),
  });

  const onSubmit = async (data) => {
    try {
      const res = await authService.login(data);
      const { token, refreshToken, user } = res.data;

      localStorage.setItem('admin_token', token);
      localStorage.setItem('admin_refresh_token', refreshToken);
      localStorage.setItem('admin_auth', 'true');

      let resolvedRole = 'Admin'; // Default fallback role
      try {
        const usersRes = await userService.getAllUsers();
        if (usersRes.data && usersRes.data.success && usersRes.data.data) {
          const matchedUser = usersRes.data.data.find(
            u => (u.email || '').toLowerCase() === (data.email || '').toLowerCase()
          );
          if (matchedUser && matchedUser.roleName) {
            const dbRoleName = matchedUser.roleName.trim();
            const normalized = dbRoleName.toLowerCase().replace(/\s+/g, '');
            if (normalized === 'superadmin' || normalized === 'suparadmin') {
              resolvedRole = 'Super Admin';
            } else {
              resolvedRole = dbRoleName;
            }
          }
        }
      } catch (roleErr) {
        console.error('Failed to resolve role dynamically from database list', roleErr);
      }

      dispatch(login({ user, role: resolvedRole }));
      toast.success(`Welcome back, ${user.name}!`);
      navigate('/dashboard');
    } catch (err) {
      toast.error('Invalid credentials entered!');
    }
  };

  return (
    <div className="flex flex-col gap-4 text-left">
      <div className="text-center">
        <h3 className="font-display font-bold text-lg text-text-main">Sign In</h3>
        <p className="text-xs text-muted-main mt-1">Enter your admin panel email credentials.</p>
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

        <Input
          label="Password"
          type="password"
          icon={FiLock}
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex justify-between items-center text-xs">
          <Link to="/forgot-password" className="text-primary-main hover:underline font-semibold">
            Forgot Password?
          </Link>
        </div>

        <Button variant="primary" type="submit" loading={isSubmitting} className="w-full mt-2 cursor-pointer">
          Sign In
        </Button>
      </form>
    </div>
  );
};

export default Login;
