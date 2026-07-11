import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiExternalLink, FiBookmark, FiRefreshCw, FiLogOut } from 'react-icons/fi';
import { toggleSubmenu } from '../../store/slices/sidebarSlice';
import { selectHasPermission } from '../../store/slices/permissionSlice';
import { logout } from '../../store/slices/authSlice';
import { SIDEBAR_MENU } from '../../constants/sidebarMenu';
import toast from 'react-hot-toast';

export const Sidebar = () => {
  const dispatch = useDispatch();
  const { isCollapsed, openSubmenus } = useSelector((state) => state.sidebar);
  
  // Grab overall state to pass to selectors
  const storeState = useSelector((state) => state);
  
  const [contextMenu, setContextMenu] = useState(null);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully!');
  };

  useEffect(() => {
    const handleCloseMenu = () => setContextMenu(null);
    document.addEventListener('click', handleCloseMenu);
    return () => document.removeEventListener('click', handleCloseMenu);
  }, []);

  const handleContextMenu = (e, item) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      title: item.title,
      path: item.path || '#',
    });
  };

  // Dynamically resolve permission for main and submenu items
  const allowedMenuItems = SIDEBAR_MENU.filter(item => {
    // If it has submenus, check if at least one is allowed
    if (item.submenu) {
      const allowedSubs = item.submenu.filter(sub => selectHasPermission(storeState, sub.permission));
      return allowedSubs.length > 0;
    }
    
    // Otherwise check main permission
    return selectHasPermission(storeState, item.permission);
  });

  return (
    <aside 
      className={`h-[calc(100vh-4rem)] md:h-screen bg-bg-card border-r border-border-main flex flex-col transition-all duration-300 overflow-y-auto select-none sticky top-16 md:top-0 z-30
        ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
      {/* Brand logo */}
      <div className={`h-16 flex items-center border-b border-border-main bg-bg-accent/10 transition-all duration-300
        ${isCollapsed ? 'justify-center px-2' : 'justify-start px-6 gap-3'}`}>
        <img 
          src="/Logo/Logo.svg" 
          alt="Verdan Logo" 
          className="h-8 w-auto max-w-full object-contain" 
        />
      </div>

      <nav className="flex-1 py-4 flex flex-col gap-1 px-3">
        {allowedMenuItems.map((item, idx) => {
          const hasSubmenu = !!item.submenu;
          const isSubmenuOpen = !!openSubmenus[item.key];
          
          return (
            <React.Fragment key={idx}>
              {item.dividerBefore && (
                <div className="border-t border-border-main my-2 mx-1" />
              )}
              {!hasSubmenu ? (
                <NavLink
                  to={item.path}
                  onContextMenu={(e) => handleContextMenu(e, item)}
                  className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all group
                    ${isActive 
                      ? 'bg-primary-main text-primary-text shadow-sm' 
                      : 'text-muted-main hover:bg-bg-accent hover:text-text-main'}`}
                >
                  <item.icon className="h-4.5 w-4.5 min-w-[18px]" />
                  {!isCollapsed && <span className="truncate">{item.title}</span>}
                </NavLink>
              ) : (
                (() => {
                  const allowedSubs = item.submenu.filter(sub => selectHasPermission(storeState, sub.permission));
                  return (
                    <div className="flex flex-col gap-0.5">
                      <button
                        onClick={() => dispatch(toggleSubmenu(item.key))}
                        onContextMenu={(e) => handleContextMenu(e, item)}
                        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold transition-all text-muted-main hover:bg-bg-accent hover:text-text-main cursor-pointer
                          ${isSubmenuOpen && !isCollapsed ? 'bg-bg-accent/40 text-text-main' : ''}`}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className="h-4.5 w-4.5 min-w-[18px]" />
                          {!isCollapsed && <span className="truncate">{item.title}</span>}
                        </div>
                        {!isCollapsed && (
                          <FiChevronDown className={`h-4 w-4 transition-transform duration-200 ${isSubmenuOpen ? 'rotate-180' : ''}`} />
                        )}
                      </button>

                      {/* Submenu Expansion */}
                      <AnimatePresence initial={false}>
                        {isSubmenuOpen && !isCollapsed && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-7 flex flex-col gap-0.5 mt-0.5"
                          >
                            {allowedSubs.map((sub, subIdx) => (
                              <NavLink
                                key={subIdx}
                                to={sub.path}
                                onContextMenu={(e) => handleContextMenu(e, sub)}
                                className={({ isActive }) => `px-4 py-2 rounded-md text-xs font-semibold transition-colors text-left
                                  ${isActive 
                                    ? 'text-primary-main bg-primary-main/10 font-bold border-l-2 border-primary-main' 
                                    : 'text-muted-main hover:text-text-main hover:bg-bg-accent/60'}`}
                              >
                                {sub.title}
                              </NavLink>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })()
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Sidebar Footer Log Out Button */}
      <div className="p-3 border-t border-border-main bg-bg-accent/5">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all group
            text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer
            ${isCollapsed ? 'justify-center px-2' : ''}`}
          title="Log Out"
        >
          <FiLogOut className="h-4.5 w-4.5 min-w-[18px]" />
          {!isCollapsed && <span>Log Out</span>}
        </button>
      </div>

      {/* Dynamic Context Menu */}
      <AnimatePresence>
        {contextMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            style={{ top: contextMenu.y, left: contextMenu.x }}
            className="fixed z-50 bg-bg-card border border-border-main shadow-premium rounded-lg p-1 w-44"
          >
            <div className="px-3 py-1.5 text-[10px] font-bold text-muted-main uppercase border-b border-border-main mb-1">
              {contextMenu.title} Actions
            </div>
            <button
              onClick={() => {
                window.open(contextMenu.path, '_blank');
                setContextMenu(null);
              }}
              className="context-menu-item"
            >
              <FiExternalLink className="h-3.5 w-3.5" />
              <span>Open in New Tab</span>
            </button>
            <button
              onClick={() => {
                toast.success(`Pinned ${contextMenu.title} to dashboard!`);
                setContextMenu(null);
              }}
              className="context-menu-item"
            >
              <FiBookmark className="h-3.5 w-3.5" />
              <span>Pin to Dashboard</span>
            </button>
            <button
              onClick={() => {
                toast.success('Page cache updated!');
                setContextMenu(null);
              }}
              className="context-menu-item"
            >
              <FiRefreshCw className="h-3.5 w-3.5" />
              <span>Reload Cache</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
};

export default Sidebar;
