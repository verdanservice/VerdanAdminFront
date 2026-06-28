import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiMenu, FiSearch, FiBell, FiMail, FiGlobe, FiSun, FiMoon, FiMaximize, FiMinimize, FiChevronDown, FiUser, FiSettings, FiLogOut } from 'react-icons/fi';
import { toggleSidebar } from '../../store/slices/sidebarSlice';
import { toggleTheme } from '../../store/slices/themeSlice';
import { logout, setRole } from '../../store/slices/authSlice';
import { ROLES } from '../../constants/roles';
import Dropdown from '../ui/Dropdown';
import toast from 'react-hot-toast';

export const Navbar = () => {
  const dispatch = useDispatch();
  const { user, role } = useSelector((state) => state.auth);
  const themeMode = useSelector((state) => state.theme.mode);
  const [isFullscreen, setIsFullscreen] = useState(false);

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
    { label: 'My Profile', icon: FiUser, onClick: () => toast('Profile details coming soon.') },
    { label: 'Settings', icon: FiSettings, onClick: () => toast('Account Settings coming soon.') },
    { divider: true },
    { label: 'Log Out', icon: FiLogOut, danger: true, onClick: handleLogout },
  ];

  const roleItems = Object.values(ROLES).map(r => ({
    label: r,
    onClick: () => handleRoleChange(r)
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
        {/* Dynamic Role Selector */}
        <Dropdown
          trigger={
            <div className="flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg bg-primary-main/10 text-primary-main cursor-pointer hover:bg-primary-main/20 transition-all select-none">
              <span>{role}</span>
              <FiChevronDown />
            </div>
          }
          items={roleItems}
          align="right"
        />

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
    </header>
  );
};

export default Navbar;
