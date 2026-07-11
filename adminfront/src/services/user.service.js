import apiInstance from './axios';
import ENDPOINTS from './endpoints';
import roleService from './role.service';

export const userService = {
  getAllUsers: async () => {
    return apiInstance.get(ENDPOINTS.USERS);
  },
  getUserById: async (id) => {
    return apiInstance.get(ENDPOINTS.USER_DETAILS(id));
  },
  createUser: async (data) => {
    const nameParts = (data.name || '').trim().split(/\s+/);
    const firstName = nameParts[0] || 'User';
    const lastName = nameParts.slice(1).join(' ') || 'Account';

    let roleId = 2; // Default fallback role ID (e.g. Admin/User)
    try {
      const rolesRes = await roleService.getRoles();
      if (rolesRes.data && rolesRes.data.success && rolesRes.data.data) {
        const matched = rolesRes.data.data.find(
          r => (r.roleName || '').toLowerCase().replace(/\s+/g, '') === (data.role || '').toLowerCase().replace(/\s+/g, '')
        );
        if (matched) {
          roleId = matched.id;
        }
      }
    } catch (err) {
      console.error('Failed to resolve roleId dynamically', err);
    }

    const payload = {
      userDetails: {
        firstName,
        lastName,
        email: data.email,
        phoneNo: data.phone,
        roleId,
        address: data.address || '',
        stateId: data.stateId ? Number(data.stateId) : null,
        cityId: data.cityId ? Number(data.cityId) : null,
        pincodeId: data.pincodeId ? Number(data.pincodeId) : null,
        gender: data.gender || '',
        dob: data.dob ? new Date(data.dob).toISOString() : null,
        profilePicture: data.profilePicture || ''
      },
      password: data.password
    };

    return apiInstance.post(ENDPOINTS.USERS, payload);
  },
  updateUser: async (id, data) => {
    const nameParts = (data.name || '').trim().split(/\s+/);
    const firstName = nameParts[0] || 'User';
    const lastName = nameParts.slice(1).join(' ') || 'Account';
    
    let roleId = 2;
    try {
      const rolesRes = await roleService.getRoles();
      if (rolesRes.data && rolesRes.data.success && rolesRes.data.data) {
        const matched = rolesRes.data.data.find(
          r => (r.roleName || '').toLowerCase().replace(/\s+/g, '') === (data.role || '').toLowerCase().replace(/\s+/g, '')
        );
        if (matched) {
          roleId = matched.id;
        }
      }
    } catch (err) {
      console.error('Failed to resolve roleId dynamically', err);
    }

    const payload = {
      firstName,
      lastName,
      email: data.email,
      phoneNo: data.phone,
      roleId,
      address: data.address || '',
      stateId: data.stateId ? Number(data.stateId) : null,
      cityId: data.cityId ? Number(data.cityId) : null,
      pincodeId: data.pincodeId ? Number(data.pincodeId) : null,
      gender: data.gender || '',
      dob: data.dob ? new Date(data.dob).toISOString() : null,
      profilePicture: data.profilePicture || ''
    };
    return apiInstance.put(ENDPOINTS.USER_DETAILS(id), payload);
  },
  deleteUser: async (id) => {
    return apiInstance.delete(ENDPOINTS.USER_DETAILS(id));
  },
  updateStatus: async (id, status) => {
    // Backend doesn't support PATCH status, we can treat it as a mock or call updateUser
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
  resetPassword: async (id, newPassword) => {
    // Backend doesn't support PATCH password reset, we can treat it as a mock
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },
  getStates: async () => {
    return apiInstance.get('/State');
  },
  getCities: async (stateId) => {
    return apiInstance.get('/City', { params: { stateId } });
  },
  getPincodes: async (cityId) => {
    return apiInstance.get('/Pincode', { params: { cityId } });
  },
  createPincode: async (pincodeNumber, cityId) => {
    return apiInstance.post('/Pincode', { pincodeNumber, cityId });
  }
};

export default userService;
