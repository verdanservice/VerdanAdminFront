import React from 'react';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-border-main py-4 px-6 bg-bg-card flex flex-col sm:flex-row justify-between items-center text-xs font-medium text-muted-main gap-2 mt-auto">
      <div>
        <span>&copy; {new Date().getFullYear()} Verdan. All rights reserved.</span>
      </div>
      <div className="flex gap-4">
        <a href="#privacy" className="hover:text-primary-main transition-colors">Privacy Policy</a>
        <a href="#terms" className="hover:text-primary-main transition-colors">Terms of Service</a>
        <a href="#support" className="hover:text-primary-main transition-colors">Support Desk</a>
      </div>
    </footer>
  );
};

export default Footer;
