import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { DISTANCE_SCHEMA } from '../../validations/schemas';
import { DUMMY_DISTANCES } from '../../data/dummyData';

export const DistanceMaster = () => {
  const fields = [
    { name: 'city', label: 'City', type: 'text', validation: DISTANCE_SCHEMA.city },
    { name: 'baseRange', label: 'Base Range', type: 'text', placeholder: 'e.g. 0 - 5 km', validation: DISTANCE_SCHEMA.baseRange },
    { name: 'basePrice', label: 'Base Price', type: 'text', placeholder: 'e.g. $2.00', validation: DISTANCE_SCHEMA.basePrice },
    { name: 'excessPricePerKm', label: 'Excess Price (per km/mile)', type: 'text', placeholder: 'e.g. $0.50', validation: DISTANCE_SCHEMA.excessPricePerKm },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
      ],
      defaultValue: 'Active',
      validation: DISTANCE_SCHEMA.status,
    },
  ];

  return (
    <CrudPage
      title="Distance Master"
      entityName="Distance Rule"
      initialData={DUMMY_DISTANCES}
      fields={fields}
      searchPlaceholder="Search distance rules by city..."
    />
  );
};

export default DistanceMaster;
