import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { BANNER_SCHEMA } from '../../validations/schemas';
import { DUMMY_BANNERS } from '../../data/dummyData';

export const OfferBanner = () => {
  const fields = [
    { name: 'title', label: 'Banner Title', type: 'text', validation: BANNER_SCHEMA.title },
    { name: 'image', label: 'Image URL', type: 'text', validation: BANNER_SCHEMA.image },
    {
      name: 'type',
      label: 'Banner Type',
      type: 'select',
      options: [{ value: 'Offer Banner', label: 'Offer Banner' }],
      defaultValue: 'Offer Banner',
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

  const initialOfferBanners = DUMMY_BANNERS.filter(b => b.type === 'Offer Banner');

  return (
    <CrudPage
      title="Offer Banners"
      entityName="Banner"
      initialData={initialOfferBanners}
      fields={fields}
      searchPlaceholder="Search offer banners..."
    />
  );
};

export default OfferBanner;
