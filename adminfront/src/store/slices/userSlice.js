import { createSlice } from '@reduxjs/toolkit';

const initialUsers = [
  { id: 1, name: 'Robert Downey', username: 'robert.d', email: 'robert@verdan.com', phone: '+1 555-7001', role: 'Admin', department: 'Management', designation: 'Senior Manager', status: 'Active' },
  { id: 2, name: 'Scarlett Johansson', username: 'scarlett.j', email: 'scarlett@verdan.com', phone: '+1 555-7002', role: 'Finance', department: 'Accounting', designation: 'Billing Lead', status: 'Active' },
  { id: 3, name: 'Chris Hemsworth', username: 'chris.h', email: 'chris@verdan.com', phone: '+1 555-7003', role: 'Support', department: 'Customer Care', designation: 'Support Executive', status: 'Active' },
  { id: 4, name: 'Mark Ruffalo', username: 'mark.r', email: 'mark@verdan.com', phone: '+1 555-7004', role: 'Operations', department: 'Logistics', designation: 'Operations Manager', status: 'Inactive' },
  { id: 5, name: 'Tom Holland', username: 'tom.h', email: 'tom@verdan.com', phone: '+1 555-7005', role: 'Manager', department: 'Operations', designation: 'Junior Coordinator', status: 'Blocked' },
];

const userSlice = createSlice({
  name: 'users',
  initialState: {
    list: initialUsers,
  },
  reducers: {
    addUser: (state, action) => {
      const newUser = {
        id: Math.max(...state.list.map(u => u.id), 0) + 1,
        ...action.payload,
        status: action.payload.status || 'Active'
      };
      state.list.unshift(newUser);
    },
    updateUser: (state, action) => {
      const { id, data } = action.payload;
      state.list = state.list.map(u => u.id === Number(id) ? { ...u, ...data } : u);
    },
    deleteUser: (state, action) => {
      state.list = state.list.filter(u => u.id !== Number(action.payload));
    },
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      state.list = state.list.map(u => u.id === Number(id) ? { ...u, status } : u);
    },
    resetPassword: (state, action) => {
      const { id, password } = action.payload;
      state.list = state.list.map(u => u.id === Number(id) ? { ...u, password } : u);
    }
  }
});

export const { addUser, updateUser, deleteUser, updateStatus, resetPassword } = userSlice.actions;
export default userSlice.reducer;
