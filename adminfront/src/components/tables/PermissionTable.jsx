import React from 'react';

export const PermissionTable = ({ roleName, currentPermissions = [], onPermissionChange }) => {
  const modules = [
    { label: 'Dashboard', key: 'dashboard', rights: ['Read'] },
    { label: 'Employees', key: 'employee', rights: ['Create', 'Read', 'Update', 'Delete'] },
    { label: 'Customers', key: 'customer', rights: ['Read', 'Update'] },
    { label: 'Workers', key: 'worker', rights: ['Read', 'Update'] },
    { label: 'Bookings', key: 'booking', rights: ['Read', 'Update', 'Approve', 'Reject'] },
    { label: 'Payments', key: 'payment', rights: ['Read', 'Refund', 'Export'] },
    { label: 'Reports', key: 'report', rights: ['Read', 'Export'] },
    { label: 'Settings', key: 'settings', rights: ['Read', 'Manage'] },
    { label: 'Notifications', key: 'notification', rights: ['Send'] },
    { label: 'Banners', key: 'banner', rights: ['Manage'] },
    { label: 'Coupons', key: 'coupon', rights: ['Manage'] },
  ];

  const allRights = ['Create', 'Read', 'Update', 'Delete', 'Export', 'Approve', 'Reject', 'Manage'];

  const handleToggle = (moduleKey, right) => {
    const permString = `${moduleKey}.${right.toLowerCase()}`;
    let newPerms;
    if (currentPermissions.includes(permString)) {
      newPerms = currentPermissions.filter(p => p !== permString);
    } else {
      newPerms = [...currentPermissions, permString];
    }
    onPermissionChange(newPerms);
  };

  return (
    <div className="w-full overflow-x-auto border border-border-main rounded-xl bg-bg-card shadow-premium">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-bg-accent/35 border-b border-border-main text-[10px] font-bold uppercase tracking-wider text-muted-main">
          <tr>
            <th className="px-6 py-4 font-bold">Module</th>
            {allRights.map(r => (
              <th key={r} className="px-3 py-4 text-center font-bold">{r}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-main text-text-main font-semibold text-xs">
          {modules.map(mod => (
            <tr key={mod.key} className="hover:bg-bg-accent/10 transition-colors border-b border-border-main/50">
              <td className="px-6 py-4 font-bold text-sm text-text-main">{mod.label}</td>
              {allRights.map(right => {
                const isApplicable = mod.rights.includes(right);
                const permString = `${mod.key}.${right.toLowerCase()}`;
                const isChecked = currentPermissions.includes(permString);

                return (
                  <td key={right} className="px-3 py-4 text-center">
                    {isApplicable ? (
                      <div className="inline-flex justify-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggle(mod.key, right)}
                          disabled={roleName === 'Super Admin'} // Super Admin has permanent full rights
                          className="h-4.5 w-4.5 rounded border-border-main text-primary-main focus:ring-primary-main/20 cursor-pointer bg-bg-card accent-primary-main disabled:opacity-50"
                        />
                      </div>
                    ) : (
                      <span className="text-[10px] text-muted-text/30 font-medium">-</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PermissionTable;
