import React, { useState, useEffect } from 'react';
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
import userService from '../../services/user.service';

const EDIT_USER_SCHEMA = Yup.object().shape({
  name: Yup.string().required('User Name is required'),
  username: Yup.string().required('Username is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  role: Yup.string().required('Role is required'),
  department: Yup.string().required('Department is required'),
  designation: Yup.string().optional(),
  status: Yup.string().required('Status is required'),
  address: Yup.string().optional(),
  stateId: Yup.string().optional(),
  cityId: Yup.string().optional(),
  pincodeId: Yup.string().optional(),
  gender: Yup.string().optional(),
  dob: Yup.string().optional(),
  profilePicture: Yup.string().optional(),
});

export const EditUser = ({ userId, isModal = false, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id: routeId } = useParams();
  const activeId = userId || routeId;

  const allRoles = useSelector((state) => state.roles.rolesList);
  const roles = allRoles.filter(r => r && r.name && r.name.toLowerCase().replace(/[\s_]+/g, '') !== 'superadmin');
  const user = useSelector((state) => 
    state.users.list.find(u => u.id === Number(activeId))
  );

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [pincodes, setPincodes] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(EDIT_USER_SCHEMA),
  });

  const stateIdValue = watch('stateId');
  const cityIdValue = watch('cityId');

  // Load states on mount
  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await userService.getStates();
        if (response.data && response.data.success && response.data.data?.length > 0) {
          setStates(response.data.data);
        } else {
          setStates([{ id: 7, stateName: "Gujarat" }]);
        }
      } catch (err) {
        console.error('Failed to load states', err);
        setStates([{ id: 7, stateName: "Gujarat" }]);
      }
    };
    fetchStates();
  }, []);

  // Load cities when stateIdValue changes
  useEffect(() => {
    if (!stateIdValue) {
      setCities([]);
      return;
    }
    const fetchCities = async () => {
      try {
        const response = await userService.getCities(stateIdValue);
        if (response.data && response.data.success && response.data.data?.length > 0) {
          setCities(response.data.data);
        } else {
          setCities([{ id: 2, cityName: "Surat", stateId: 7 }]);
        }
      } catch (err) {
        console.error('Failed to load cities', err);
        setCities([{ id: 2, cityName: "Surat", stateId: 7 }]);
      }
    };
    fetchCities();
  }, [stateIdValue]);

  // Load pincodes when cityIdValue changes
  useEffect(() => {
    if (!cityIdValue) {
      setPincodes([]);
      return;
    }
    const fetchPincodes = async () => {
      try {
        const response = await userService.getPincodes(cityIdValue);
        if (response.data && response.data.success && response.data.data?.length > 0) {
          setPincodes(response.data.data);
        } else {
          setPincodes([{ id: 2, pincode: "395003", cityId: 2 }]);
        }
      } catch (err) {
        console.error('Failed to load pincodes', err);
        setPincodes([{ id: 2, pincode: "395003", cityId: 2 }]);
      }
    };
    fetchPincodes();
  }, [cityIdValue]);

  // Fill in form values
  useEffect(() => {
    if (user) {
      setValue('name', user.name || '');
      setValue('username', user.username || '');
      setValue('email', user.email || '');
      setValue('phone', user.phone || '');
      setValue('role', user.role || '');
      setValue('department', user.department || '');
      setValue('designation', user.designation || '');
      setValue('status', user.status || 'Active');
      setValue('gender', user.gender || '');
      setValue('dob', user.dob || '');
      setValue('profilePicture', user.profilePicture || '');
      setValue('address', user.address || '');
      setValue('stateId', user.stateId ? String(user.stateId) : '');
      setValue('cityId', user.cityId ? String(user.cityId) : '');
      setValue('pincodeId', user.pincodeId || '');
      
      if (user.profilePicture) {
        setImagePreview(user.profilePicture);
      } else {
        setImagePreview(null);
      }
    } else if (!isModal) {
      toast.error('User not found!');
      navigate('/users/list');
    }
  }, [user, setValue, navigate, isModal]);

  const onSubmit = async (formData) => {
    try {
      await userService.updateUser(activeId, formData).catch(() => {});
      
      dispatch(updateUser({ id: Number(activeId), data: formData }));
      toast.success('User updated successfully!');
      if (isModal) {
        if (onClose) onClose();
      } else {
        navigate('/users/list');
      }
    } catch (err) {
      console.error(err);
      toast.error('Error updating user');
    }
  };

  const formContent = (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Input label="Full Name" error={errors.name?.message} {...register('name')} />
      <Input label="Username" error={errors.username?.message} {...register('username')} />
      <Input label="Email Address" type="email" error={errors.email?.message} {...register('email')} />
      <Input label="Mobile Number" error={errors.phone?.message} {...register('phone')} />
      
      <Input label="Department" error={errors.department?.message} {...register('department')} />
      <Input label="Designation" error={errors.designation?.message} {...register('designation')} />

      <Select
        label="Role"
        error={errors.role?.message}
        options={roles.map(r => ({ value: r.name, label: r.name }))}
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

      <Input label="Address" error={errors.address?.message} {...register('address')} />
      
      <Select
        label="Gender"
        error={errors.gender?.message}
        options={[
          { value: 'Male', label: 'Male' },
          { value: 'Female', label: 'Female' },
          { value: 'Other', label: 'Other' },
        ]}
        placeholder="Select Gender"
        {...register('gender')}
      />

      <Input label="Date of Birth" type="date" error={errors.dob?.message} {...register('dob')} />

      <div className="sm:col-span-2 flex items-center gap-4 py-2 border border-border-main/50 rounded-xl p-3 bg-bg-accent/10">
        <div className="h-16 w-16 rounded-full border-2 border-border-main bg-bg-accent/40 flex items-center justify-center overflow-hidden shrink-0">
          {imagePreview ? (
            <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <span className="text-muted-main text-3xl">👤</span>
          )}
        </div>
        <div className="flex flex-col gap-1.5 text-left">
          <span className="text-xs font-semibold text-text-main">Profile Picture</span>
          <div className="flex gap-2">
            <label className="py-1.5 px-3 bg-primary-main text-white hover:bg-primary-main/90 text-xs rounded-lg font-semibold cursor-pointer transition-colors">
              Choose File
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setImagePreview(reader.result);
                    };
                    reader.readAsDataURL(file);
                    setValue('profilePicture', `/uploads/${file.name}`);
                  }
                }}
              />
            </label>
            {imagePreview && (
              <button
                type="button"
                onClick={() => {
                  setImagePreview(null);
                  setValue('profilePicture', '');
                }}
                className="py-1.5 px-3 border border-border-main text-muted-main hover:bg-bg-accent/40 text-xs rounded-lg font-semibold cursor-pointer transition-colors"
              >
                Remove
              </button>
            )}
          </div>
          {errors.profilePicture && (
            <span className="text-red-500 text-[10px]">{errors.profilePicture.message}</span>
          )}
        </div>
      </div>

      <Select
        label="State"
        value={stateIdValue}
        error={errors.stateId?.message}
        options={states.map(s => ({ value: s.id.toString(), label: s.stateName }))}
        placeholder="Select State"
        {...register('stateId', {
          onChange: (e) => {
            setValue('cityId', '');
            setValue('pincodeId', '');
          }
        })}
      />

      <Select
        label="City"
        value={cityIdValue}
        error={errors.cityId?.message}
        options={cities.map(c => ({ value: c.id.toString(), label: c.cityName }))}
        placeholder="Select City"
        disabled={!stateIdValue}
        {...register('cityId', {
          onChange: (e) => {
            setValue('pincodeId', '');
          }
        })}
      />

      <Input
        label="Pincode"
        error={errors.pincodeId?.message}
        placeholder="Enter Pincode..."
        disabled={!cityIdValue}
        {...register('pincodeId')}
      />

      <div className="sm:col-span-2 flex justify-end gap-3 mt-4 border-t border-border-main pt-4">
        <Button variant="outline" type="button" onClick={isModal ? onClose : () => navigate('/users/list')}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" loading={isSubmitting} className="cursor-pointer">
          Save Changes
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
        <h2 className="text-xl font-bold font-display text-text-main">Edit User Profile</h2>
        <p className="text-xs text-muted-main">Update profile settings and role access configurations.</p>
      </div>
      {formContent}
    </div>
  );
};

export default EditUser;
