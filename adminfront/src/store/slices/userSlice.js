import { createSlice } from '@reduxjs/toolkit';

const savedUsers = typeof window !== 'undefined' ? localStorage.getItem('verdan_users') : null;

const defaultFakeEmails = [
  'robert@verdan.com',
  'scarlett@verdan.com',
  'chris@verdan.com',
  'mark@verdan.com',
  'tom@verdan.com'
];

let initialUsers = [];
if (savedUsers) {
  try {
    const parsed = JSON.parse(savedUsers);
    if (Array.isArray(parsed)) {
      initialUsers = parsed.filter(u => u && u.email && !defaultFakeEmails.includes(u.email));
    }
  } catch (e) {
    console.error('Failed to parse saved users', e);
  }
}

const userSlice = createSlice({
  name: 'users',
  initialState: {
    list: initialUsers,
  },
  reducers: {
    setUsers: (state, action) => {
      state.list = action.payload;
      localStorage.setItem('verdan_users', JSON.stringify(state.list));
    },
    addUser: (state, action) => {
      const newUser = {
        id: Math.max(...state.list.map(u => u.id), 0) + 1,
        ...action.payload,
        status: action.payload.status || 'Active'
      };
      state.list.unshift(newUser);
      localStorage.setItem('verdan_users', JSON.stringify(state.list));
    },
    updateUser: (state, action) => {
      const { id, data } = action.payload;
      state.list = state.list.map(u => u.id === Number(id) ? { ...u, ...data } : u);
      localStorage.setItem('verdan_users', JSON.stringify(state.list));
    },
    deleteUser: (state, action) => {
      state.list = state.list.filter(u => u.id !== Number(action.payload));
      localStorage.setItem('verdan_users', JSON.stringify(state.list));
    },
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      state.list = state.list.map(u => u.id === Number(id) ? { ...u, status } : u);
      localStorage.setItem('verdan_users', JSON.stringify(state.list));
    },
    resetPassword: (state, action) => {
      const { id, password } = action.payload;
      state.list = state.list.map(u => u.id === Number(id) ? { ...u, password } : u);
      localStorage.setItem('verdan_users', JSON.stringify(state.list));
    }
  }
});

export const { setUsers, addUser, updateUser, deleteUser, updateStatus, resetPassword } = userSlice.actions;
export default userSlice.reducer;
