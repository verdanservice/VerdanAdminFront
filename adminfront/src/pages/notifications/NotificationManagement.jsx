import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { NOTIFICATION_SCHEMA } from '../../validations/schemas';
import { DUMMY_NOTIFICATIONS } from '../../data/dummyData';

export const NotificationManagement = () => {
  const fields = [
    { name: 'title', label: 'Notification Title', type: 'text', validation: NOTIFICATION_SCHEMA.title },
    { name: 'body', label: 'Message Body', type: 'text', validation: NOTIFICATION_SCHEMA.body },
    {
      name: 'type',
      label: 'Target Audience',
      type: 'select',
      options: [
        { value: 'All Users', label: 'All Users' },
        { value: 'Customers', label: 'Customers' },
        { value: 'Workers', label: 'Workers' },
      ],
      defaultValue: 'All Users',
      validation: NOTIFICATION_SCHEMA.type,
    },
    { name: 'scheduledTime', label: 'Scheduled Date/Time', type: 'text', placeholder: 'YYYY-MM-DD HH:MM', validation: NOTIFICATION_SCHEMA.scheduledTime },
  ];

  return (
    <CrudPage
      title="Notification Management"
      entityName="Notification"
      initialData={DUMMY_NOTIFICATIONS}
      fields={fields}
      searchPlaceholder="Search notifications..."
    />
  );
};

export default NotificationManagement;
