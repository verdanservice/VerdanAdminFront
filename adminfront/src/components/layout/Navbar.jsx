import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiMenu, FiSearch, FiBell, FiMail, FiGlobe, FiSun, FiMoon, FiMaximize, FiMinimize, FiChevronDown, FiUser, FiSettings, FiLogOut } from 'react-icons/fi';
import { toggleSidebar } from '../../store/slices/sidebarSlice';
import { toggleTheme } from '../../store/slices/themeSlice';
import { logout, setRole } from '../../store/slices/authSlice';
import { ROLES } from '../../constants/roles';
import Dropdown from '../ui/Dropdown';
import Modal from '../ui/Modal';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import userService from '../../services/user.service';
import toast from 'react-hot-toast';

export const Navbar = () => {
  const dispatch = useDispatch();
  const { user, role } = useSelector((state) => state.auth);
  const themeMode = useSelector((state) => state.theme.mode);
  const users = useSelector((state) => state.users.list);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [stateName, setStateName] = useState('');
  const [cityName, setCityName] = useState('');

  const loggedInUser = React.useMemo(() => {
    if (!user) return null;
    return users.find(u => (u.email || '').toLowerCase() === (user.email || '').toLowerCase()) || user;
  }, [users, user]);

  useEffect(() => {
    if (loggedInUser && loggedInUser.stateId) {
      userService.getStates().then(res => {
        const found = res.data?.data?.find(s => s.id === Number(loggedInUser.stateId));
        if (found) setStateName(found.stateName);
      }).catch(() => {});
    }
    if (loggedInUser && loggedInUser.cityId) {
      userService.getCities(loggedInUser.stateId).then(res => {
        const found = res.data?.data?.find(c => c.id === Number(loggedInUser.cityId));
        if (found) setCityName(found.cityName);
      }).catch(() => {});
    }
  }, [loggedInUser]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch((err) => {
        console.error('Fullscreen request rejected', err);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => {
          setIsFullscreen(false);
        });
      }
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully!');
  };

  const handleRoleChange = (newRole) => {
    dispatch(setRole(newRole));
    toast.success(`Role switched to ${newRole}!`);
  };

  const profileItems = [
    { label: 'My Profile', icon: FiUser, onClick: () => setIsProfileOpen(true) },
    { label: 'Settings', icon: FiSettings, onClick: () => toast('Account Settings coming soon.') },
    { divider: true },
    { label: 'Log Out', icon: FiLogOut, danger: true, onClick: handleLogout },
  ];

  const roles = useSelector((state) => state.roles.rolesList);
  const roleItems = roles.map(r => ({
    label: r.name,
    onClick: () => handleRoleChange(r.name)
  }));

  const langItems = [
    { label: 'English (US)', onClick: () => toast.success('Language changed to English') },
    { label: 'Spanish (ES)', onClick: () => toast.success('Idioma cambiado a Español') },
  ];

  const notificationItems = [
    { label: 'User Mark R. registered', onClick: () => {} },
    { label: 'Refund request completed on TXN-405', onClick: () => {} },
    { label: 'Payout PAY-803 processed', onClick: () => {} },
  ];

  const messageItems = [
    { label: 'Bruce Wayne: Update wiring quote', onClick: () => {} },
    { label: 'Emma Watson: House cleaning finished', onClick: () => {} },
  ];

  return (
    <header className="w-full h-16 border-b border-border-main bg-bg-card flex items-center justify-between px-6 sticky top-0 z-40 transition-colors duration-200">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-1.5 rounded-lg hover:bg-bg-accent text-text-main transition-colors cursor-pointer"
          aria-label="Toggle Sidebar"
        >
          <FiMenu className="h-5 w-5" />
        </button>

        {/* Search */}
        <div className="hidden md:flex items-center relative text-muted-main">
          <FiSearch className="absolute left-3 h-4 w-4" />
          <input
            type="text"
            placeholder="Quick search..."
            className="pl-9 pr-4 py-1.5 border border-border-main bg-bg-accent/40 text-text-main placeholder:text-muted-text/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main w-60 transition-all focus:w-72"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">


        {/* Language */}
        <Dropdown
          trigger={
            <button className="p-2 rounded-lg hover:bg-bg-accent text-text-main transition-colors cursor-pointer">
              <FiGlobe className="h-4.5 w-4.5" />
            </button>
          }
          items={langItems}
          align="right"
        />

        {/* Theme Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2 rounded-lg hover:bg-bg-accent text-text-main transition-colors cursor-pointer"
        >
          {themeMode === 'dark' ? <FiSun className="h-4.5 w-4.5" /> : <FiMoon className="h-4.5 w-4.5" />}
        </button>

        {/* Fullscreen */}
        <button
          onClick={toggleFullscreen}
          className="p-2 rounded-lg hover:bg-bg-accent text-text-main transition-colors cursor-pointer"
        >
          {isFullscreen ? <FiMinimize className="h-4.5 w-4.5" /> : <FiMaximize className="h-4.5 w-4.5" />}
        </button>

        {/* Messages */}
        <Dropdown
          trigger={
            <button className="p-2 rounded-lg hover:bg-bg-accent text-text-main relative transition-colors cursor-pointer">
              <FiMail className="h-4.5 w-4.5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>
          }
          items={messageItems}
          align="right"
        />

        {/* Notifications */}
        <Dropdown
          trigger={
            <button className="p-2 rounded-lg hover:bg-bg-accent text-text-main relative transition-colors cursor-pointer">
              <FiBell className="h-4.5 w-4.5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500" />
            </button>
          }
          items={notificationItems}
          align="right"
        />

        {/* Separator */}
        <div className="h-8 w-px bg-border-main mx-1" />

        {/* Profile Dropdown */}
        <Dropdown
          trigger={
            <div className="flex items-center gap-2 cursor-pointer pl-1 group select-none">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                alt="user avatar"
                className="h-8 w-8 rounded-full object-cover border border-border-main"
              />
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-bold text-text-main leading-none group-hover:text-primary-main transition-colors">
                  {user?.name}
                </span>
                <span className="text-[9px] text-muted-main font-bold mt-1">
                  {role}
                </span>
              </div>
              <FiChevronDown className="hidden lg:block text-muted-main h-4 w-4" />
            </div>
          }
          items={profileItems}
          align="right"
        />
      </div>

      <Modal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} title="My Profile" size="md">
        {loggedInUser && (
          <div className="flex flex-col gap-5 text-left select-none">
            <div className="flex items-center gap-4 border-b border-border-main pb-4">
              <img
                src={loggedInUser.profilePicture || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120'}
                alt="Profile picture"
                className="h-20 w-20 rounded-full object-cover border-2 border-primary-main/20 shadow-md"
              />
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-bold text-lg text-text-main leading-none">{loggedInUser.name}</h3>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-bold">{loggedInUser.designation || 'Administrator'}</span>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={loggedInUser.status === 'Active' ? 'success' : 'danger'}>
                    {loggedInUser.status || 'Active'}
                  </Badge>
                  <span className="text-[10px] text-muted-main font-semibold">
                    Role: {loggedInUser.role || role}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-muted-main block font-semibold mb-0.5">Username</span>
                <span className="text-text-main text-sm font-bold bg-bg-accent/20 px-2.5 py-1.5 rounded-lg border border-border-main/55 block">
                  {loggedInUser.username || '-'}
                </span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold mb-0.5">Email Address</span>
                <span className="text-text-main text-sm font-bold bg-bg-accent/20 px-2.5 py-1.5 rounded-lg border border-border-main/55 block">
                  {loggedInUser.email || '-'}
                </span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold mb-0.5">Mobile Number</span>
                <span className="text-text-main text-sm font-bold bg-bg-accent/20 px-2.5 py-1.5 rounded-lg border border-border-main/55 block">
                  {loggedInUser.phone || '-'}
                </span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold mb-0.5">Department</span>
                <span className="text-text-main text-sm font-bold bg-bg-accent/20 px-2.5 py-1.5 rounded-lg border border-border-main/55 block">
                  {loggedInUser.department || '-'}
                </span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold mb-0.5">Gender</span>
                <span className="text-text-main text-sm font-bold bg-bg-accent/20 px-2.5 py-1.5 rounded-lg border border-border-main/55 block">
                  {loggedInUser.gender || '-'}
                </span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold mb-0.5">Date of Birth</span>
                <span className="text-text-main text-sm font-bold bg-bg-accent/20 px-2.5 py-1.5 rounded-lg border border-border-main/55 block">
                  {loggedInUser.dob ? new Date(loggedInUser.dob).toLocaleDateString() : '-'}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-muted-main block font-semibold mb-0.5">Address</span>
                <span className="text-text-main text-sm font-bold bg-bg-accent/20 px-2.5 py-1.5 rounded-lg border border-border-main/55 block">
                  {loggedInUser.address || '-'}
                </span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold mb-0.5">State</span>
                <span className="text-text-main text-sm font-bold bg-bg-accent/20 px-2.5 py-1.5 rounded-lg border border-border-main/55 block">
                  {stateName || '-'}
                </span>
              </div>
              <div>
                <span className="text-muted-main block font-semibold mb-0.5">City & Pincode</span>
                <span className="text-text-main text-sm font-bold bg-bg-accent/20 px-2.5 py-1.5 rounded-lg border border-border-main/55 block">
                  {cityName ? `${cityName}${loggedInUser.pincodeId ? ` - ${loggedInUser.pincodeId}` : ''}` : '-'}
                </span>
              </div>
            </div>

            <div className="flex justify-end mt-2 pt-3 border-t border-border-main">
              <Button variant="primary" size="sm" onClick={() => setIsProfileOpen(false)}>
                Close Profile
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </header>
  );
};

export default Navbar;
