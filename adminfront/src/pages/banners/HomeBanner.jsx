import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { BANNER_SCHEMA } from '../../validations/schemas';
import { DUMMY_BANNERS } from '../../data/dummyData';

export const HomeBanner = () => {
  const fields = [
    { name: 'title', label: 'Banner Title', type: 'text', validation: BANNER_SCHEMA.title },
    { name: 'image', label: 'Image URL', type: 'text', validation: BANNER_SCHEMA.image },
    {
      name: 'type',
      label: 'Banner Type',
      type: 'select',
      options: [{ value: 'Home Banner', label: 'Home Banner' }],
      defaultValue: 'Home Banner',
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

  const initialHomeBanners = DUMMY_BANNERS.filter(b => b.type === 'Home Banner');

  return (
    <CrudPage
      title="Home Banners"
      entityName="Banner"
      initialData={initialHomeBanners}
      fields={fields}
      searchPlaceholder="Search home banners..."
    />
  );
};

export default HomeBanner;
