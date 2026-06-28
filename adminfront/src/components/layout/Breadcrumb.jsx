import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';

export const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // If we are on dashboard/home page, no need for deep breadcrumbs
  if (pathnames.length === 0) return null;

  return (
    <nav className="flex items-center gap-1.5 text-xs font-semibold text-muted-main mb-5 select-none text-left">
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-primary-main transition-colors"
      >
        <FiHome className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        
        // Format display name from url slug (e.g. global-master -> Global Master)
        const displayName = name
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');

        return (
          <React.Fragment key={name}>
            <FiChevronRight className="h-3 w-3 text-muted-text/30" />
            {isLast ? (
              <span className="text-text-main font-bold">{displayName}</span>
            ) : (
              <Link
                to={routeTo}
                className="hover:text-primary-main transition-colors"
              >
                {displayName}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
