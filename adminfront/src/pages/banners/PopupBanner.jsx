import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { BANNER_SCHEMA } from '../../validations/schemas';
import { DUMMY_BANNERS } from '../../data/dummyData';

export const PopupBanner = () => {
  const fields = [
    { name: 'title', label: 'Banner Title', type: 'text', validation: BANNER_SCHEMA.title },
    { name: 'image', label: 'Image URL', type: 'text', validation: BANNER_SCHEMA.image },
    {
      name: 'type',
      label: 'Banner Type',
      type: 'select',
      options: [{ value: 'Popup Banner', label: 'Popup Banner' }],
      defaultValue: 'Popup Banner',
      validation: BANNER_SCHEMA.type,
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
      ],
      defaultValue: 'Active',
      validation: BANNER_SCHEMA.status,
    },
  ];

  const initialPopupBanners = DUMMY_BANNERS.filter(b => b.type === 'Popup Banner');

  return (
    <CrudPage
      title="Popup Banners"
      entityName="Banner"
      initialData={initialPopupBanners}
      fields={fields}
      searchPlaceholder="Search popup banners..."
    />
  );
};

export default PopupBanner;
